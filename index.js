const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'pasword@123',
  database: 'dbdokter'
});

db.connect(err => {
  if (err) {
    console.error('Gagal konek ke database:', err);
  } else {
    console.log('Terhubung ke database MySQL (dbdokter)');
  }
});

app.get('/dokter', (req, res) => {
  db.query('SELECT * FROM dokter', (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

app.post('/dokter', (req, res) => {
  const { nama, jk } = req.body;
  db.query(
    'INSERT INTO dokter (id,nama, jk) VALUES (?, ?, ?)',
    [nama, jk],
    (err, result) => {
      if (err) throw err;
      res.json({ message: 'Data dokter berhasil ditambahkan', id: result.insertId });
    }
  );
});

app.get('/dokter/:id', (req, res) => {
  db.query('SELECT * FROM dokter WHERE id = ?', [req.params.id], (err, result) => {
    if (err) throw err;
    res.json(result[0]);
  });
});

app.put('/dokter/:id', (req, res) => {
  const { nama, jk } = req.body;
  db.query(
    'UPDATE dokter SET nama=?, jk=? WHERE id=?',
    [nama, jk, req.params.id],
    (err) => {
      if (err) throw err;
      res.json({ message: 'Data dokter berhasil diperbarui' });
    }
  );
});

app.delete('/dokter/:id', (req, res) => {
  db.query('DELETE FROM dokter WHERE id = ?', [req.params.id], (err) => {
    if (err) throw err;
    res.json({ message: 'Data dokter berhasil dihapus' });
  });
});

app.listen(3000, () => console.log('Server berjalan di port 3000'));
