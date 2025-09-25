const database = 'test';

const collection = 'messages';

use(database);

//db['messages'].find();

db.messages.find().sort({ dataHora: 1 });

db.messages.find().sort({ dataHora: -1 });

db.messages.find({ mensagem: { $regex: "lol", $options: 'i' } });
