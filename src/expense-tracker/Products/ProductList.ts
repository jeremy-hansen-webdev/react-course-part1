import { Category } from "./Category";
import { Product } from "./Product";

export class ProductList {
  private total: number = 0;
  private products: Product[] = [];
  private categoryNames: Category[] = [];

  addProduct(product: Product): void {
    this.products.push(product);
  }

  findByCategory(id: number): Product[] {
    return this.products.filter((product) => product.category.id === id);
  }

  deleteProductById(id: number): void {
    this.products = this.products.filter((p) => p.id !== id);
  }

  getAll(): Product[] {
    return this.products;
  }

  getTotal(): number {
    this.total = this.products.reduce((sum, product) => sum + product.cost, 0);
    return this.total;
  }

  getCategoryNames(): Category[] {
    this.categoryNames = this.products.map((p) => p.category);
    return this.categoryNames;
  }
}

const categoryGrocieries = new Category(1, "Groceries");

const PL = new ProductList();
const product1 = new Product(1, "milk", "whole milk", 5, categoryGrocieries);
PL.addProduct(product1);
const product2 = new Product(2, "cerial", "corn flakes", 9, categoryGrocieries);
PL.addProduct(product2);
const product3 = new Product(3, "rasins", "red", 6, categoryGrocieries);
PL.addProduct(product3);
const product4 = new Product(4, "apple", "pink lady", 5, categoryGrocieries);
PL.addProduct(product4);

const categorySpirits = new Category(2, "Spirits");

const product5 = new Product(5, "beer", "carona 6 pack", 11, categorySpirits);
PL.addProduct(product5);
const product6 = new Product(6, "beer", "coors 6 pack", 8, categorySpirits);
PL.addProduct(product6);
const product7 = new Product(7, "spirit", "rum bacardi", 9, categorySpirits);
PL.addProduct(product7);
const product8 = new Product(8, "wine", "Josh red", 15, categorySpirits);
PL.addProduct(product8);
const product9 = new Product(9, "wine", "Josh white", 13, categorySpirits);
PL.addProduct(product9);

export const productList = PL;


