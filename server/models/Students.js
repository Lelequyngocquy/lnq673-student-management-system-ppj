module.exports = (sequelize,DataTypes) =>{
    const Students = sequelize.define("Students",{
        name:{
            type: DataTypes.STRING,
            allowNull: false
        },
        studentID: {
            type: DataTypes.STRING,
            allowNull: false
        },
        address:{
            type: DataTypes.STRING,
            allowNull: false
        },
        pass:{
            type: DataTypes.BOOLEAN,
            allowNull: false
        }
    });
    return Students;
}