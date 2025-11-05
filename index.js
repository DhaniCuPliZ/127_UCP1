const express = require('express');
const app = express();
const port = 3000;
const db = require('./models');
const hotel = require('./models/hotel');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.listen(port, () => {
  console.log('Server started on port 3000');

});
db.sequelize.sync()
     .then((result) =>{
    app.listen(3000, () => {
    console.log('Server started');
     })
})
    .catch((err) => {
     console.log(err);

})

app.post('/hotel', async (req, res) => {
  const data = req.body;

  try {
    const hotel = await db.hotel.create(data);
    res.send(hotel);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

app.get('/hotel', async (req, res) => {
    try {
        const hotel = await db.hotel.findAll();
        res.send(hotel);
    } catch (error) {
        res.send({ message: error.message });
    }
});


app.put('/hotel/:id', async (req, res) => {
    const id = req.params.id;
    const data = req.body;
    try {
        const hotel = await db.hotel.findByPk(id);
        if (!hotel) {
            return res.status(404).send({ message: 'Hotel not found' });
        }
        await hotel.update(data);
        res.send({ message: 'Hotel berhasil diupdate', hotel });
    } catch (error) {
        res.send({ message: error.message });
    }
});


app.delete('/hotel/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const hotel = await db.hotel.findByPk(id);
    if (!hotel) {
        return res.status(404).send({ message: 'Hotel not found' });
    }
    await hotel.destroy();
    res.send({ message: 'Hotel berhasil dihapus' });
    } catch (error) {
        res.status(500).send(err)
    }
});



