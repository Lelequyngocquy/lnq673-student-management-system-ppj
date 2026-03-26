import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';

function Manage() {
    const [inputValue, setInputValue] = useState('');
    const [initialList, setInitialList] = useState([]);
    const [students, setStudents] = useState([]); // Mảng lưu sinh viên hiển thị
    const [errorMessage, setErrorMessage] = useState('');
    const [newStudent, setNewStudent] = useState({ name: '', studentID: '', address: '', pass: false });
    const [isFormVisible, setIsFormVisible] = useState(false); // Biến trạng thái kiểm soát hiển thị form

    const navigate = useNavigate();
    const location = useLocation();
    
  
    // Lấy toàn bộ sinh viên khi component được render lần đầu
    useEffect(() => {
        axios.get("http://localhost:5000/students")
            .then((response) => {
                setStudents(response.data);
                setInitialList(response.data);
                console.log(`Home loading`);
            })
            .catch((error) => {
                console.error('Error fetching all students:', error);
                setErrorMessage('Cannot connect to database');
            });
    }, [location]); // Thêm location để chạy lại mỗi khi điều hướng về Home
    
    
    const handleSearch = () => {
        if (!inputValue) {
            // Nếu không có input, hiển thị lại toàn bộ sinh viên từ API
            setStudents(initialList); 
            setErrorMessage(''); // Xóa lỗi nếu có
        } else {
            // Nếu có inputValue, thực hiện tìm kiếm với regex
            const filteredStudents = initialList.filter(student => {
                const regex = new RegExp(inputValue.split('').join('.*'), 'i');
                return regex.test(student.studentID) || regex.test(student.name);
            });
            setStudents(filteredStudents); // Cập nhật danh sách hiển thị
    
            if (filteredStudents.length === 0) {
                setStudents([])
                setErrorMessage('No students found'); // Hiển thị thông báo nếu không tìm thấy
            } else {
                setErrorMessage(''); // Xóa thông báo lỗi nếu tìm thấy
            }
        }
    };
    
    

    const addNewStudent = (e) => {
        e.preventDefault();
        
        // Kiểm tra lần cuối xem ID có trùng không
        const isDuplicate = initialList.some(student => student.studentID === newStudent.studentID);
        
        if (isDuplicate) {
            setErrorMessage('Student ID already exists');
            return; // Không cho phép submit form nếu ID trùng
        }
        
        axios.post(`http://localhost:5000/students`, newStudent)
            .then(() => {
                setNewStudent({ name: '', studentID: '', address: '', pass: false });
                setIsFormVisible(false); // Ẩn form sau khi thêm sinh viên
                // Cập nhật danh sách sinh viên sau khi thêm mới
                axios.get("http://localhost:5000/students")
                    .then(response => setStudents(response.data));
                setErrorMessage('');
            })
            .catch((error) => {
               console.error('Catch problem:', error);
            });
    };
    

    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            handleSearch(); // Gọi hàm tìm kiếm khi nhấn Enter
        }
    };

    const tableRowClick = (id) => {
        navigate(`/manage/student/${id}`); // Đường dẫn bạn muốn chuyển tới
    };

    return (
        <div className="container text-center" style={{ marginTop: '50px' , userSelect:'none'}}>
            <h1>Student Management</h1>
            <div className="input-group mb-3" style={{ maxWidth: '500px', margin: '0 auto' }}>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Enter StudentID"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button className="btn btn-primary" onClick={handleSearch}>
                    Search
                </button>
            </div>

            <div>
                <button 
                    className="btn btn-danger" 
                    onClick={() => setIsFormVisible(!isFormVisible)} // Toggle hiển thị form
                >
                    {isFormVisible ? 'Cancel Adding' : 'Add New Student'}
                </button>
            </div>

            <div>
                {/* Hiển thị form dựa vào isFormVisible */}
                {isFormVisible && (
                    <form className="mt-4" onSubmit={addNewStudent}>
                    <table className='table table-bordered '>
                        <tbody>
                            <tr>
                                <td className="align-middle">Name</td>
                                <td>
                                    <div className="row">
                                        <div className="col-12">
                                            <input  type="text" className="form-control"  value={newStudent.name} 
                                            onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} 
                                            required/>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td className="align-middle">Student ID</td>
                                <td>
                                    <div className="row">
                                        <div className="col-12">
                                            <input
                                                type="text"  className="form-control"  value={newStudent.studentID}
                                                onChange={(e) => setNewStudent({ ...newStudent, studentID: e.target.value })}
                                                required />
                                        </div>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td className="align-middle">Address</td>
                                <td>
                                    <div className="row">
                                        <div className="col-12">
                                            <input
                                                type="text"   className="form-control" value={newStudent.address}
                                                onChange={(e) => setNewStudent({ ...newStudent, address: e.target.value })}
                                                required  />
                                        </div>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td className="align-middle">Pass</td>
                                <td>
                                    <div className="row">
                                        <div className="col-12">
                                            <select
                                                className="form-control"
                                                value={newStudent.pass ? 'Yes' : 'No'} // Chuyển đổi giá trị true/false thành 'Yes'/'No'
                                                onChange={(e) => setNewStudent({ ...newStudent, pass: e.target.value === 'Yes' })} // Chuyển đổi 'Yes'/'No' thành true/false
                                            >
                                                <option value="Yes">Yes</option>
                                                <option value="No">No</option>
                                            </select>

                                        </div>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <button type="submit" className="btn btn-success">Submit</button>
                </form>
                
                )}
            </div>
            {errorMessage && <div className="alert alert-danger mt-4">{errorMessage}</div>}

            <div className="table-responsive">
                <table className="table table-striped mt-4 table-hover rounded">
                    <thead className="table-success ">
                        <tr>
                            <th>Student ID</th>
                            <th>Name</th>
                            <th>Address</th>
                            <th>Pass</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.length > 0 ? (
                            students.map((student) => (
                                <tr key={student.studentID} onClick={()=>{tableRowClick(student.studentID)}} style={{cursor: 'pointer'}}  >
                                    <td>{student.studentID}</td>
                                    <td>{student.name}</td>
                                    <td>{student.address}</td>
                                    <td>{student.pass ? 'Yes' : 'No'}</td>  
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center">
                                    Empty
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            
            
        </div>
    );
}

export default Manage;
