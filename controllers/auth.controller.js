const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { PrismaClient } = require('../generated/prisma')
const { PrismaPg } = require('@prisma/adapter-pg')

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

const registerUsers = async (req, res) => {
    try {
        //destruccture the required input
        const { email, password, fullName, businessName } = req.body;

        //basic email validation
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password required' });
        }
        //Check if users exist
        const existingUser = await prisma.user.findUnique({ where: { email } });

        if (existingUser) {
            return res.status(400).json({ message: 'User already exist' });
        }

        //hash the password
        const hashePassword = await bcrypt.hash(password, 10);

        //Create the user
        const newUser = await prisma.user.create({
            data: {
                email,
                password: hashePassword,
                fullName,
                businessName,
            },
        });

        //Generate token
        const token = jwt.sign(
            { id: newUser.id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        //Respond to the frontend, Never send back the password
        return res.status(201).json({
            message: 'User  registered succesfully',
            token,
            user: {
                id: newUser.id,
                email:  newUser.email,
                fullName: newUser.fullName,
                businessName:  newUser.businessName,
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: ' Something went wrong' });
    }
}

module.exports = {registerUsers}
