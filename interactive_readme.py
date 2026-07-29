#!/usr/bin/env python3
import sys

# In-memory product data from script.js
products = [
  {
    "id": 1,
    "name": "Heritage Leather Sandal",
    "category": "men",
    "price": 64,
    "oldPrice": 89,
    "rating": 4.8,
    "badge": "30% Off",
    "description": "A premium leather-look sandal with soft lining, secure straps, and a cushioned city sole.",
    "sizes": ["7", "8", "9", "10", "11"]
  },
  {
    "id": 2,
    "name": "Urban Trek Comfort",
    "category": "men",
    "price": 58,
    "oldPrice": 74,
    "rating": 4.6,
    "badge": "Best Seller",
    "description": "Rugged enough for travel and refined enough for everyday wear, with a grippy outsole.",
    "sizes": ["7", "8", "9", "10", "11"]
  },
  {
    "id": 3,
    "name": "Metro Office Slide",
    "category": "men",
    "price": 49,
    "oldPrice": 65,
    "rating": 4.5,
    "badge": "New",
    "description": "Clean, minimal slides made for easy dressing and long days on your feet.",
    "sizes": ["6", "7", "8", "9", "10"]
  },
  {
    "id": 4,
    "name": "Velvet Strap Wedge",
    "category": "women",
    "price": 72,
    "oldPrice": 96,
    "rating": 4.9,
    "badge": "25% Off",
    "description": "A graceful wedge sandal with plush straps, stable lift, and a dress-ready finish.",
    "sizes": ["5", "6", "7", "8", "9"]
  },
  {
    "id": 5,
    "name": "Pearl Day Flat",
    "category": "women",
    "price": 54,
    "oldPrice": 68,
    "rating": 4.7,
    "badge": "Trending",
    "description": "Elegant everyday flats with a refined strap detail and flexible comfort base.",
    "sizes": ["5", "6", "7", "8", "9"]
  },
  {
    "id": 6,
    "name": "Soft Gold Slide",
    "category": "women",
    "price": 46,
    "oldPrice": 62,
    "rating": 4.4,
    "badge": "Deal",
    "description": "A lightweight slide with a soft footbed and subtle metallic finish.",
    "sizes": ["5", "6", "7", "8"]
  },
  {
    "id": 7,
    "name": "Junior Sport Sandal",
    "category": "kids",
    "price": 35,
    "oldPrice": 48,
    "rating": 4.8,
    "badge": "Kids Pick",
    "description": "A secure, washable sport sandal with flexible traction for playground days.",
    "sizes": ["10C", "11C", "12C", "1Y", "2Y"]
  },
  {
    "id": 8,
    "name": "Rainbow Comfort Clog",
    "category": "kids",
    "price": 29,
    "oldPrice": 39,
    "rating": 4.5,
    "badge": "Fun Style",
    "description": "Bright, lightweight footwear with easy-clean material and a playful everyday shape.",
    "sizes": ["9C", "10C", "11C", "12C", "1Y"]
  },
  {
    "id": 9,
    "name": "School Comfort Strap",
    "category": "kids",
    "price": 33,
    "oldPrice": 44,
    "rating": 4.6,
    "badge": "Value",
    "description": "A soft, secure sandal made for school runs, family outings, and daily play.",
    "sizes": ["10C", "11C", "12C", "1Y", "2Y"]
  }
]

# Simple user-defined cart state for terminal session
terminal_cart = {} # product_id: quantity

def display_header():
    print("=" * 60)
    print(" 👡  WELCOME TO THE SANDAL STORE INTERACTIVE COMPANION CLI  👡 ")
    print("=" * 60)
    print("This interactive tool lets you browse products, calculate sales,")
    print("simulate cart purchases, and get expert sizing advice!")
    print("-" * 60)

def display_menu():
    print("\n[MAIN MENU] Please select an option:")
    print("1) 📚 Browse Product Catalog")
    print("2) 🔍 Search Products")
    print("3) 📐 Footwear Sizing Advisor")
    print("4) 🛒 Cart Simulator & Checkout Estimation")
    print("5) 📊 Sales Totals Calculator (Staff Helper)")
    print("6) ℹ️ About the Sandal Store")
    print("7) ❌ Exit Companion")
    print("-" * 60)

def browse_catalog():
    print("\n--- PRODUCT CATALOG ---")
    print("Categories: men | women | kids | all")
    choice = input("Enter category to view: ").strip().lower()

    filtered = products
    if choice in ["men", "women", "kids"]:
        filtered = [p for p in products if p["category"] == choice]
        print(f"\nShowing products in: '{choice.capitalize()}'")
    else:
        print("\nShowing all products:")

    print("-" * 60)
    for p in filtered:
        print(f"[{p['id']}] {p['name']} ({p['category'].capitalize()})")
        print(f"    Price: ${p['price']} (Was: ${p['oldPrice']}) | Badge: {p['badge']} | Rating: ★ {p['rating']}")
        print(f"    Sizes: {', '.join(p['sizes'])}")
        print(f"    Description: {p['description']}")
        print("-" * 60)

def search_products():
    print("\n--- SEARCH CATALOG ---")
    query = input("Enter keyword (e.g. leather, sport, comfort, strap): ").strip().lower()
    if not query:
        print("Empty search query. Returning to menu.")
        return

    found = []
    for p in products:
        combined = f"{p['name']} {p['category']} {p['description']}".lower()
        if query in combined:
            found.append(p)

    print(f"\nFound {len(found)} result(s) for '{query}':")
    print("-" * 60)
    for p in found:
        print(f"[{p['id']}] {p['name']} - ${p['price']} ({p['category'].capitalize()})")
        print(f"    Description: {p['description']}")
        print("-" * 60)

def sizing_advisor():
    print("\n--- FOOTWEAR SIZING ADVISOR ---")
    print("Select target demographic:")
    print("1) Adult Men's Sizing")
    print("2) Adult Women's Sizing")
    print("3) Kids' Footwear Sizing")
    demo_choice = input("Option: ").strip()

    if demo_choice == "1":
        print("\n--- Adult Men's Sizing Matrix ---")
        print("  US/Indian Size  |  Euro Size  |  Foot Length (Approx)")
        print("  ----------------------------------------------------")
        print("        7         |     40      |       25.0 cm")
        print("        8         |     41      |       25.8 cm")
        print("        9         |     42      |       26.7 cm")
        print("       10         |     43      |       27.5 cm")
        print("       11         |     44      |       28.3 cm")
    elif demo_choice == "2":
        print("\n--- Adult Women's Sizing Matrix ---")
        print("  US/Indian Size  |  Euro Size  |  Foot Length (Approx)")
        print("  ----------------------------------------------------")
        print("        5         |     36      |       22.0 cm")
        print("        6         |     37      |       22.9 cm")
        print("        7         |     38      |       23.7 cm")
        print("        8         |     39      |       24.6 cm")
        print("        9         |     40      |       25.4 cm")
    elif demo_choice == "3":
        print("\n--- Kids' Footwear Sizing Matrix ---")
        print("  US/Indian Size  |  UK Sizing  |  Age Bracket (Typical)")
        print("  -----------------------------------------------------")
        print("       9C         |     8C      |        3-4 Years")
        print("      10C         |     9C      |        4-5 Years")
        print("      11C         |    10C      |        5-6 Years")
        print("      12C         |    11C      |        6-7 Years")
        print("       1Y         |    13C      |        7-8 Years")
        print("       2Y         |     1Y      |        8-9 Years")
    else:
        print("Invalid selection.")

def cart_simulator():
    global terminal_cart
    while True:
        print("\n--- CART SIMULATOR & CHECKOUT ---")
        if not terminal_cart:
            print("Your simulated cart is currently empty.")
        else:
            print("Current Simulated Items:")
            print("-" * 50)
            subtotal = 0
            for pid, qty in terminal_cart.items():
                p = next(item for item in products if item["id"] == pid)
                item_total = p["price"] * qty
                subtotal += item_total
                print(f" - {p['name']} x{qty} @ ${p['price']} each = ${item_total:.2f}")

            # Apply 10% discount if order subtotal is >= $120.00
            discount = 0.0
            if subtotal >= 120.00:
                discount = subtotal * 0.1

            final_total = subtotal - discount
            print("-" * 50)
            print(f"Subtotal:         ${subtotal:.2f}")
            print(f"Discount (10%):  -${discount:.2f}" if discount > 0 else "Discount:         $0.00 (Spend $120+ for 10% off!)")
            print(f"Shipping:         Free Shipping over $79 (Included)")
            print(f"Total Estimate:   ${final_total:.2f}")
            print("-" * 50)

        print("\nOptions:")
        print("a) Add a Product to simulated cart")
        print("r) Remove/decrease a product")
        print("c) Clear cart")
        print("b) Back to Main Menu")
        opt = input("Choice: ").strip().lower()

        if opt == "a":
            pid_input = input("Enter Product ID to add: ").strip()
            try:
                pid = int(pid_input)
                p = next((item for item in products if item["id"] == pid), None)
                if p:
                    terminal_cart[pid] = terminal_cart.get(pid, 0) + 1
                    print(f"Added 1x '{p['name']}' to simulated cart.")
                else:
                    print("Product ID not found in catalog.")
            except ValueError:
                print("Invalid input. Please enter a number.")
        elif opt == "r":
            pid_input = input("Enter Product ID to remove: ").strip()
            try:
                pid = int(pid_input)
                if pid in terminal_cart:
                    terminal_cart[pid] -= 1
                    if terminal_cart[pid] <= 0:
                        del terminal_cart[pid]
                    print("Updated product quantity in cart.")
                else:
                    print("Product not found in simulated cart.")
            except ValueError:
                print("Invalid input. Please enter a number.")
        elif opt == "c":
            terminal_cart.clear()
            print("Simulated cart cleared.")
        elif opt == "b":
            break
        else:
            print("Invalid option.")

def sales_calculator():
    print("\n--- STAFF HELPER: DAILY SALES TOTALS CALCULATOR ---")
    print("This matches our standard store admin calculation helper (similar to t1.py).")
    try:
        n_input = input("Enter number of transactions to sum: ").strip()
        if not n_input:
            print("Cancelled.")
            return
        n = int(n_input)
        total = 0.0
        for i in range(n):
            sale_input = input(f"Enter sale amount for transaction {i+1}: $").strip()
            total += float(sale_input)
        print(f"\nCalculation Complete!")
        print(f"Total Sales Summed = ${total:.2f}")
    except ValueError:
        print("Invalid numeric value entered. Calculator reset.")

def about_store():
    print("\n--- ABOUT SANDAL STORE ---")
    print("Sandal Store curates versatile, high-quality, and modern family footwear.")
    print("Our design principles focus on Indian retail favorites optimized with:")
    print("  - Double-cushioned premium textured footbeds")
    print("  - Lightweight and water-resistant high-grip outsoles")
    print("  - Clean minimal everyday aesthetics for town, play, or formal settings.")
    print("\nAddress: 42 Comfort Avenue, Central Market, New Delhi, India")
    print("Email:   support@sandalstore.example")
    print("Phone:   +91 98765 43210")

def main():
    display_header()
    while True:
        display_menu()
        choice = input("Enter your choice (1-7): ").strip()
        if choice == "1":
            browse_catalog()
        elif choice == "2":
            search_products()
        elif choice == "3":
            sizing_advisor()
        elif choice == "4":
            cart_simulator()
        elif choice == "5":
            sales_calculator()
        elif choice == "6":
            about_store()
        elif choice == "7":
            print("\nThank you for using the Sandal Store Companion CLI! Goodbye!\n")
            sys.exit(0)
        else:
            print("Invalid selection. Please choose an option from 1 to 7.")

if __name__ == "__main__":
    main()
