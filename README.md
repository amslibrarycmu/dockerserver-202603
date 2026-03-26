# AMS Library Project Setup Guide

# โครงสร้างไฟล์ที่สำคัญ

- `init_db_amslibclass.sql`: สคริปต์สำหรับสร้างฐานข้อมูลและตาราง (สำหรับ Import แมนนวล)
- `docker-compose.yml`: ไฟล์หลักในการรัน Containers ทั้งหมด
- `.env.example`: แม่แบบการตั้งค่ารหัสผ่านและฐานข้อมูล
- `gateway/default.conf`: การตั้งค่า Nginx Reverse Proxy

## ขั้นตอนการติดตั้งสำหรับทีม IT

### 1. การเตรียมไฟล์ Environment

แก้ไขไฟล์ `.env.example` และเปลี่ยนชื่อเป็น `.env` จากนั้นกำหนดค่าในส่วน **Database Configurable** ตามมาตรฐานความปลอดภัยของเครื่องเซิร์ฟเวอร์:

- `DB_ROOT_PASSWORD`: รหัสผ่าน Root ของ MySQL
- `DB_USER`: ชื่อผู้ใช้งานฐานข้อมูล
- `DB_PASSWORD`: รหัสผ่านสำหรับผู้ใช้งาน
  _(หมายเหตุ: แนะนำให้คงค่า `DB_NAME=amslibclass` และ `DB_HOST=db` ไว้เพื่อให้ระบบเชื่อมต่อกันได้ทันที)_

### 2. การสั่งรันระบบ (Docker)

เปิด Terminal ในโฟลเดอร์โปรเจกต์แล้วรันคำสั่ง:
docker compose up -d --build

### 3. การจัดการฐานข้อมูล (Manual Import)

เมื่อ Containers ถูกรันเรียบร้อยแล้ว ให้ทำการติดตั้งฐานข้อมูลดังนี้:
เข้าไปที่ phpMyAdmin (http://[IP-Address-ของเซิร์ฟเวอร์]:8081) >> Import ไฟล์ init_db_amslibclass.sql

### หมายเหตุสำหรับโครงสร้าง Database:

- โปรเจกต์นี้มาพร้อมกับ Docker MySQL Service (Container) ในตัว
- หากต้องการใช้ External Database ของคณะ: รบกวนปรับค่า DB*HOST ในไฟล์ .env ให้ชี้ไปยัง IP ของฐานข้อมูลกลาง และปิด Service db ใน docker-compose.yml *(อยู่ในบรรทัดที่ 34 ถึง 46)\_
