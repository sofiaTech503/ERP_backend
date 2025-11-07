// models/Produtos.js
import { DataTypes, Model } from "sequelize";

export class Produto extends Model {}

export const initProduto = (sequelize) => {
  Produto.init(
    {
      nome: { type: DataTypes.STRING, allowNull: false },
      preco: { type: DataTypes.FLOAT, allowNull: false },
    },
    {
      sequelize,
      modelName: "Produto",
      tableName: "produtos",
      timestamps: false,
    }
  );
};
