const express = require('express');
const router = express.Router();
const { Students } = require('../models');
const { Op } = require('sequelize'); // Import Op từ Sequelize

// Lấy danh sách sinh viên hoặc tìm kiếm theo studentID
router.get('/', async (req, res) => {
    const { id } = req.query;
    try {
        let students;
        
        if (id) {
            // Tìm kiếm sinh viên theo studentID
            students = await Students.findAll({
                where: { studentID: { [Op.like]: `%${id}%` } }
            });
        } else {
            // Lấy toàn bộ sinh viên nếu không có id
            students = await Students.findAll();
        }

        // Nếu không tìm thấy sinh viên nào
        if (students.length === 0) {
            return res.status(404).json({ message: 'No students found' });
        }

        res.json(students);
    } catch (error) {
        console.error('Error fetching student:', error);
        res.status(500).json({ message: 'Error fetching student', error: error.message });
    }
});

// Thêm mới sinh viên
router.post('/', async (req, res) => {
    try {
        const student = req.body;
        const newStudent = await Students.create(student);
        res.json(newStudent);
    } catch (error) {
        console.error('Error adding student:', error);
        res.status(500).json({ message: 'Error adding student', error: error.message });
    }
});

// Lấy thông tin sinh viên theo studentID
router.get('/:studentID', async (req, res) => {
    const studentID = req.params.studentID;
    
    try {
        const student = await Students.findOne({
            where: { studentID: studentID }
        });

        if (student) {
            res.json(student); // Gửi thông tin sinh viên nếu tìm thấy
            console.log('Sending StudentID: ', student.studentID);
        } else {
            res.status(404).json({ message: 'Student not found' }); // Nếu không tìm thấy sinh viên
        }
    } catch (error) {
        console.error('Error fetching student:', error);
        res.status(500).json({ message: 'Server error' }); // Nếu có lỗi từ server
    }
});

// Xóa sinh viên theo studentID
router.delete('/:studentID', async (req, res) => {
    const studentID = req.params.studentID;
    try {
        const deletedCount = await Students.destroy({
            where: { studentID: studentID }
        });
        
        if (deletedCount > 0) {
            return res.json({ success: true }); // Gửi lại thông báo thành công
        } else {
            return res.json({ success: false }); // Gửi lại thông báo không thành công
        }
    } catch (error) {
        console.error('Error deleting student:', error);
        return res.status(500).json({ success: false }); // Gửi lỗi nếu có
    }
});

// Chỉnh sửa thông tin sinh viên
router.put('/:studentID', async (req, res) => {
    const studentID = req.params.studentID;
    const updatedData = req.body; // Nhận thông tin cập nhật từ client

    try {
        const [updatedCount] = await Students.update(updatedData, {
            where: { studentID: studentID }
        });
        
        if (updatedCount > 0) {
            return res.json({ success: true }); // Gửi lại thông báo thành công
        } else {
            return res.status(404).json({ success: false, message: 'Student not found' }); // Không tìm thấy sinh viên để cập nhật
        }
    } catch (error) {
        console.error('Error updating student:', error);
        return res.status(500).json({ success: false }); // Gửi lỗi nếu có
    }
});

module.exports = router;
