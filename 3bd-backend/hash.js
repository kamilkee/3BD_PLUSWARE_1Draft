import bcrypt from 'bcrypt'

const password = 'P@ssword010'
const hash = await bcrypt.hash(password, 10)
console.log(hash)