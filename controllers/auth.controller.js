const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../prisma/client');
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
        const hashedPassword = await bcrypt.hash(password, 10);

        //Create the user
        const newUser = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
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
                email: newUser.email,
                fullName: newUser.fullName,
                businessName: newUser.businessName,
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: ' Something went wrong' });
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'All feild required' });
        }
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: 'Invalid email or password' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
                businessName: user.businessName,
            },
        });
        
    } catch (error) {
        return res.status(500).json({ message: 'Something went wrong' })
    }
}

module.exports = { registerUsers, loginUser }
