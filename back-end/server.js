const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:3000',
    'https://chittorbarassociation.onrender.com'
];

app.use(cors({
    origin: function (origin, callback) {
        // allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);
        if (allowedOrigins.indexOf(origin) === -1) {
            const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
            return callback(new Error(msg), false);
        }
        return callback(null, true);
    },
    credentials: true
}));
app.use(express.json());

// Database Setup
const dbPath = path.resolve(__dirname, 'bar_association.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        initDb();
    }
});

// Initialize Database
const bcrypt = require('bcryptjs');

// Initialize Database
function initDb() {
    db.serialize(() => {
        // Create Users table
        db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT,
      role TEXT,
      last_login_at DATETIME
    )`);

        // Check if Admin exists, if not create
        db.get("SELECT * FROM users WHERE username = ?", ["Admin"], (err, row) => {
            if (!row) {
                // Hash the password before storing
                const salt = bcrypt.genSaltSync(10);
                const hashedPassword = bcrypt.hashSync("Admin@123", salt);

                const stmt = db.prepare("INSERT INTO users (username, password, role) VALUES (?, ?, ?)");
                stmt.run("Admin", hashedPassword, "admin");
                console.log("Seeded Admin user with hashed password.");

                // Seed Advocate
                const advocateHash = bcrypt.hashSync("Advocate@123", salt);
                stmt.run("Advocate", advocateHash, "advocate");
                console.log("Seeded Advocate user.");

                // Seed Client
                const clientHash = bcrypt.hashSync("Client@123", salt);
                stmt.run("Client", clientHash, "client");
                console.log("Seeded Client user.");

                stmt.finalize();
            }
        });
    });
}

// API Routes

// Login Endpoint
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    console.log(`[LOGIN ATTEMPT] Username: ${username}`);

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    // Find user by username first
    const query = "SELECT * FROM users WHERE username = ?";
    db.get(query, [username], (err, user) => {
        if (err) {
            console.error('[DATABASE ERROR]', err.message);
            return res.status(500).json({ error: err.message });
        }

        if (user) {
            // Compare provided password with stored hash
            const isMatch = bcrypt.compareSync(password, user.password);

            if (isMatch) {
                // Update last_login_at
                const updateQuery = "UPDATE users SET last_login_at = datetime('now', 'localtime') WHERE id = ?";
                db.run(updateQuery, [user.id], (updateErr) => {
                    if (updateErr) {
                        console.error('[AUDIT UPDATE FAILED]', updateErr.message);
                    } else {
                        console.log(`[AUDIT] Updated last_login_at for ${user.username}`);
                    }
                });

                console.log(`[LOGIN SUCCESS] User: ${user.username} authenticated.`);
                res.json({
                    message: 'Login successful',
                    user: { id: user.id, username: user.username, role: user.role }
                });
            } else {
                console.log(`[LOGIN FAILED] Invalid password for user: ${username}`);
                res.status(401).json({ error: 'Invalid credentials' });
            }
        } else {
            console.log(`[LOGIN FAILED] User not found: ${username}`);
            res.status(401).json({ error: 'Invalid credentials' });
        }
    });
});

// --- User Management APIs ---

// Get all users
app.get('/api/users', (req, res) => {
    const query = "SELECT id, username, role, last_login_at FROM users";
    db.all(query, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ users: rows });
    });
});

// Create User
app.post('/api/users', (req, res) => {
    const { username, password, role } = req.body;
    if (!username || !password || !role) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    const query = "INSERT INTO users (username, password, role) VALUES (?, ?, ?)";
    db.run(query, [username, hashedPassword, role], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'User created successfully', id: this.lastID });
    });
});

// Update User
app.put('/api/users/:id', (req, res) => {
    const { username, role, password } = req.body;
    const { id } = req.params;

    let query, params;

    if (password) {
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(password, salt);
        query = "UPDATE users SET username = ?, role = ?, password = ? WHERE id = ?";
        params = [username, role, hashedPassword, id];
    } else {
        query = "UPDATE users SET username = ?, role = ? WHERE id = ?";
        params = [username, role, id];
    }

    db.run(query, params, function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'User updated successfully' });
    });
});

// Delete User
app.delete('/api/users/:id', (req, res) => {
    const { id } = req.params;
    const query = "DELETE FROM users WHERE id = ?";
    db.run(query, [id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'User deleted successfully' });
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
