import validator from 'validator';

console.log(validator.isEmail('foo@bar.com'));

console.log(validator.isEmail('fo  o@bsa ar.com'));
