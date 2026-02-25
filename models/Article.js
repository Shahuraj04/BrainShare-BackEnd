const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Article = sequelize.define('Article', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    category: {
        type: DataTypes.ENUM('Tech', 'AI', 'Backend', 'Frontend', 'DevOps', 'Other'),
        defaultValue: 'Tech',
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    summary: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    tags: {
        type: DataTypes.STRING,
        allowNull: true,
        get() {
            const value = this.getDataValue('tags');
            return value ? value.split(',') : [];
        },
        set(val) {
            if (Array.isArray(val)) {
                this.setDataValue('tags', val.join(','));
            } else {
                this.setDataValue('tags', val);
            }
        },
    },
    authorId: {
        type: DataTypes.INTEGER,
        references: {
            model: User,
            key: 'id',
        },
    },
});

Article.belongsTo(User, { as: 'author', foreignKey: 'authorId' });
User.hasMany(Article, { as: 'articles', foreignKey: 'authorId' });

module.exports = Article;
