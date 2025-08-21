<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        Product::create([
            'name' => 'Pizza',
            'description' => 'Delicious cheese pizza',
            'price' => 250.00,
            'stock' => 80,
            'image' => 'products/pizza.jpg'
        ]);

        Product::create([
            'name' => 'Vegetable Mix',
            'description' => 'Healthy mix of fresh vegetables',
            'price' => 28.00,
            'stock' => 120,
            'image' => 'products/food.jpg'
        ]);

        Product::create([
            'name' => 'Coffee',
            'description' => 'Aromatic coffee blend',
            'price' => 80.00,
            'stock' => 50,
            'image' => 'products/coffee.jpg'
        ]);
        Product::create([
            'name' => 'Salad',
            'description' => 'Fresh garden salad',
            'price' => 60.00,
            'stock' => 30,
            'image' => 'products/salad.jpg'
        ]);
    }
}
