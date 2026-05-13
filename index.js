const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();
app.use(express.json());

const MY_PHONE = "0658805208"; 

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/redeem', async (req, res) => {
    const { voucher_url } = req.body;
    const hash = voucher_url ? voucher_url.split('v=')[1] : null;
    if (!hash) return res.json({ message: "รูปแบบลิงก์ไม่ถูกต้อง" });

    try {
        await axios.post(`https://gift.truemoney.com/campaign/v1/redeem/${hash}/redeem`, {
            mobile: MY_PHONE,
            voucher_hash: hash
        });
        res.json({ message: "สำเร็จ! เงินเข้าบัญชี 0658805208 แล้ว" });
    } catch (err) {
        res.json({ message: "ข้อผิดพลาด: ซองเต็มหรือหมดอายุ" });
    }
});

app.listen(3000, () => {
    console.log(`=== ระบบเริ่มทำงานแล้ว ===`);
    console.log(`เปิดเว็บที่: http://localhost:3000`);
});
