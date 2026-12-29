var crypto = require('crypto');

var keysStore = {};

function createKey(label) {
  var randomPart = crypto.randomBytes(24).toString('hex');
  var key = 'sk_live_' + randomPart;
  var createdAt = new Date().toISOString();

  keysStore[key] = {
    key: key,
    label: label || 'default',
    createdAt: createdAt
  };

  return keysStore[key];
}

function listKeys() {
  var result = [];
  var allKeys = Object.keys(keysStore);

  for (var i = 0; i < allKeys.length; i++) {
    var k = allKeys[i];
    result.push({
      key: keysStore[k].key,
      label: keysStore[k].label,
      createdAt: keysStore[k].createdAt
    });
  }

  return result;
}

function deleteKey(key) {
  if (!Object.prototype.hasOwnProperty.call(keysStore, key)) {
    return false;
  }

  delete keysStore[key];
  return true;
}

module.exports = {
  createKey: createKey,
  listKeys: listKeys,
  deleteKey: deleteKey
};
