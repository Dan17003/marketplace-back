const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Category = require('./Category'); // Importar Categorías

const Product = sequelize.define('Product', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(100), allowNull: false },
    precio: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    descripcion: { type: DataTypes.TEXT, allowNull: true },
    imageUrl: { type: DataTypes.TEXT, allowNull: true } // 🆕 Nuevo Campo
}, { tableName: 'products', timestamps: true });

// 🆕 Relación: Un producto pertenece a una categoría
Product.belongsTo(Category, { foreignKey: 'CategoryId', as: 'categoria' });
Category.hasMany(Product, { foreignKey: 'CategoryId' });

module.exports = Product;