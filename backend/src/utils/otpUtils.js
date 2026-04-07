const crypto = require('crypto');

const generateOtp = (length = 6) => {
  const digits = '0123456789';
  let otp = '';
  for (let i = 0; i < length; i += 1) {
    otp += digits[Math.floor(Math.random() * digits.length)];
  }
  return otp;
};

const hashOtp = (otp) => {
  return crypto.createHash('sha256').update(otp).digest('hex');
};

const compareOtp = (candidateOtp, storedHash) => {
  if (!candidateOtp || !storedHash) {
    return false;
  }
  return hashOtp(candidateOtp) === storedHash;
};

module.exports = {
  generateOtp,
  hashOtp,
  compareOtp,
};
