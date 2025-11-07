const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'your_mysql_user',
  password: 'your_mysql_password',
  database: 'your_database_name'
});

db.connect(err => {
  if (err) throw err;
  console.log('Connected to MySQL');
});

// Save deadline
app.post('/save-deadline', (req, res) => {
  const { username, deadline } = req.body;
  db.query(
    'REPLACE INTO user_deadlines (username, deadline) VALUES (?, ?)',
    [username, deadline],
    err => {
      if (err) return res.status(500).send('Error saving deadline');
      res.send('Deadline saved');
    }
  );
});

// Get deadline
app.get('/get-deadline/:username', (req, res) => {
  const username = req.params.username;
  db.query(
    'SELECT deadline FROM user_deadlines WHERE username = ?',
    [username],
    (err, results) => {
      if (err) return res.status(500).send('Error fetching deadline');
      if (results.length === 0) return res.status(404).send('User not found');
      res.json({ deadline: results[0].deadline });
    }
  );
});

app.listen(3000, () => console.log('Server running on port 3000'));
