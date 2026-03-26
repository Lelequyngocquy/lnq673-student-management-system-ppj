import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function StudentInfo() {
    const navigate = useNavigate();
    let { studentID } = useParams();
    const [thisStudent, setThisStudent] = useState({});
    const [isEditing, setIsEditing] = useState(false); // Trạng thái chỉnh sửa

    useEffect(() => {
        axios.get(`http://localhost:5000/students/${studentID}`)
            .then((response) => {
                setThisStudent(response.data);
                console.log('Student data fetched');
            });
    }, [studentID]);

    const backToManage = () => {
        navigate('/manage');
    };

    const deleteStudent = async () => {
        const confirmed = window.confirm('Are you sure you want to delete this student?');
        if (!confirmed) {
            return;
        }

        try {
            const response = await axios.delete(`http://localhost:5000/students/${studentID}`);
            if (response.data.success) {
                console.log('Delete Completed');
                backToManage();
            } else {
                alert('Removing uncompleted');
            }
        } catch (error) {
            alert('Error deleting student');
        }
    };

    const saveChanges = async () => {
        try {
            const response = await axios.put(`http://localhost:5000/students/${studentID}`, thisStudent);
            if (response.data.success) {
                console.log('Update Completed');
                setIsEditing(false); // Đóng form chỉnh sửa
            } else {
                alert('Updating failed');
            }
        } catch (error) {
            alert('Error updating student');
        }
    };

    const cancelEdit = () => {
        setIsEditing(false); 
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-lg-6">
                    <div className="card shadow-sm">
                        <div className="card-header text-center ">
                            <h2>Student Information</h2>
                        </div>
                        <div className="card-body">
                            <table className="table table-bordered table-hover">
                                <tbody>
                                    <tr>
                                        <td><strong>Full Name:</strong></td>
                                        <td>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    value={thisStudent.name || ''}
                                                    onChange={(e) => setThisStudent({ ...thisStudent, name: e.target.value })}
                                                    className="form-control"
                                                />
                                            ) : (
                                                thisStudent.name || 'N/A'
                                            )}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><strong>Student ID:</strong></td>
                                        <td>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    value={thisStudent.studentID || ''}
                                                    onChange={(e) => setThisStudent({ ...thisStudent, studentID: e.target.value })}
                                                    className="form-control"
                                                />
                                            ) : (
                                                thisStudent.studentID || 'N/A'
                                            )}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><strong>Location:</strong></td>
                                        <td>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    value={thisStudent.address || ''}
                                                    onChange={(e) => setThisStudent({ ...thisStudent, address: e.target.value })}
                                                    className="form-control"
                                                />
                                            ) : (
                                                thisStudent.address || 'N/A'
                                            )}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><strong>Pass:</strong></td>
                                        <td>
                                            {isEditing ? (
                                                <select
                                                    value={thisStudent.pass ? 'Yes' : 'No'}
                                                    onChange={(e) => setThisStudent({ ...thisStudent, pass: e.target.value === 'Yes' })}
                                                    className="form-control"
                                                >
                                                    <option value="Yes">Yes</option>
                                                    <option value="No">No</option>
                                                </select>
                                            ) : (
                                                thisStudent.pass ? 'Yes' : 'No'
                                            )}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <button className='btn btn-danger mx-1' onClick={deleteStudent}>Delete Profile</button>
                            {isEditing ? (
                                <>
                                    <button className='btn btn-success mx-1' onClick={saveChanges}>Save</button>
                                    <button className='btn btn-secondary mx-1' onClick={cancelEdit}>Cancel</button>
                                </>
                            ) : (
                                <button className='btn btn-warning mx-1' onClick={() => setIsEditing(true)}>Edit</button>
                            )}
                        </div>
                        <div className="card-footer text-center">
                            <button className="btn btn-primary" onClick={backToManage}>Back To Manage</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StudentInfo;
