# --- STEP 1: DEFINE THE BRAIN ---
def smart_budget_optimizer():
    debts = []
    
    print("--- 📱 Mobile Debt Optimizer ---")
    
    # --- STEP 2: GET USER INPUT ---
    while True:
        name = input("\nEnter debt name (or type 'done' to finish): ")
        if name.lower() == 'done':
            break
            
        try:
            amount = float(input(f"How much do you owe for {name}? "))
            rate = float(input(f"What is the interest rate % for {name}? "))
            
            # Add to our list
            debts.append({"name": name, "amount": amount, "rate": rate})
        except ValueError:
            print("❌ Error: Please enter numbers for amount and rate!")

    if not debts:
        print("No debts entered. Exiting...")
        return

    # --- STEP 3: GET THE BUDGET ---
    try:
        budget = float(input("\nTotal cash available to pay today: "))
    except ValueError:
        print("Invalid budget. Setting to 0.")
        budget = 0

    # --- STEP 4: THE ALGORITHM (Greedy Sort) ---
    # Sorting by interest rate (descending)
    debts.sort(key=lambda x: x['rate'], reverse=True)

    print("\n" + "="*30)
    print("      OPTIMIZED PLAN")
    print("="*30)

    for d in debts:
        if budget >= d['amount']:
            print(f"✅ PAID FULL: {d['name']} (${d['amount']})")
            budget -= d['amount']
        elif budget > 0:
            print(f"⚠️ PAID PARTIAL: {d['name']} (Paid ${budget:.2f})")
            budget = 0
        else:
            print(f"❌ UNPAID: {d['name']}")

    print("="*30)
    print(f"Remaining Cash: ${budget:.2f}")

# --- STEP 5: RUN THE APP ---
smart_budget_optimizer()
