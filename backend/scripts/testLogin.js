const axios = require('axios');

const API_URL = 'http://localhost:7000/api/auth';

const testLogin = async () => {
    try {
        console.log('Attempting login with admin@smartshowroom.com...');
        const res = await axios.post(`${API_URL}/login`, {
            email: 'admin@smartshowroom.com',
            password: 'admin123'
        });

        console.log('Login Status:', res.status);
        console.log('Login Success:', res.data.message);

        if (res.data.token) {
            console.log('Token received. Testing /me endpoint...');
            try {
                const meRes = await axios.get(`${API_URL}/me`, {
                    headers: { Authorization: `Bearer ${res.data.token}` }
                });
                console.log('/me Status:', meRes.status);
                console.log('/me User:', meRes.data.email);
                console.log('✅ LOGIN FLOW VERIFIED SUCCESS');
            } catch (meError) {
                console.error('❌ /me Verification Failed:', meError.response?.status, meError.response?.data);
            }
        } else {
            console.error('❌ No token in response!');
        }

    } catch (error) {
        console.error('❌ Login Failed:', error.response?.status, error.response?.data || error.message);
    }
};

testLogin();
