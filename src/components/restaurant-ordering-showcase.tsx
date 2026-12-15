"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CakeSlice,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CupSoda,
  Info,
  Minus,
  Pizza,
  Plus,
  ReceiptText,
  RotateCcw,
  Salad,
  Sandwich,
  Search,
  ShoppingBag,
  Soup,
  Trash2,
  Utensils,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { getSitePath } from "@/config/site";
import {
  DISHES,
  RESTAURANT_CATEGORIES,
  dishById,
  formatRestaurantMoney,
  type Dish,
  type OrderMethod,
  type RestaurantCategory,
} from "@/config/the-table";
import styles from "./restaurant-ordering-showcase.module.css";

type Screen = "Menu" | "Customize" | "Bag" | "Checkout" | "Confirmation";

type CartItem = {
  key: string;
  dishId: string;
  quantity: number;
  optionIds: string[];
  drinkChoice?: string;
  notes: string;
  unitPriceCents: number;
};

type CheckoutDetails = {
  tableNumber: string;
  name: string;
  phone: string;
  pickupTime: string;
  address: string;
  deliveryInstructions: string;
};

type PlacedOrder = {
  number: number;
  method: OrderMethod;
  details: CheckoutDetails;
  payment: string;
  items: CartItem[];
  subtotalCents: number;
  feeCents: number;
  totalCents: number;
  statusIndex: number;
};

const ORDER_METHODS: OrderMethod[] = ["Dine-in", "Pickup", "Delivery"];
const PICKUP_TIMES = ["As soon as possible", "In 30 minutes", "In 45 minutes", "In 1 hour", "In 2 hours"];
const TABLES = Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, "0"));
const DEFAULT_DETAILS: CheckoutDetails = {
  tableNumber: "",
  name: "",
  phone: "",
  pickupTime: "As soon as possible",
  address: "",
  deliveryInstructions: "",
};

const CATEGORY_ICONS = {
  All: Utensils,
  Starters: Soup,
  Burgers: Sandwich,
  Pizza,
  Salads: Salad,
  Desserts: CakeSlice,
  Drinks: CupSoda,
};

const defaultPayment = (method: OrderMethod) => {
  if (method === "Dine-in") return "Pay at the table";
  if (method === "Pickup") return "Pay on pickup";
  return "Cash on delivery";
};

const paymentOptions = (method: OrderMethod) => [defaultPayment(method), "Card payment (demo)"];

const itemUnitPrice = (dish: Dish, optionIds: string[]) =>
  dish.priceCents + dish.options.filter((option) => optionIds.includes(option.id)).reduce((sum, option) => sum + option.priceCents, 0);

const itemSignature = (item: Pick<CartItem, "dishId" | "optionIds" | "drinkChoice" | "notes">) =>
  [item.dishId, [...item.optionIds].sort().join(","), item.drinkChoice ?? "", item.notes.trim()].join("|");

const itemDetails = (item: CartItem) => {
  const dish = dishById(item.dishId);
  if (!dish) return [];
  return [
    ...(item.drinkChoice ? [item.drinkChoice] : []),
    ...dish.options.filter((option) => item.optionIds.includes(option.id)).map((option) => option.label),
  ];
};

function OrderMethodDropdown({ value, onChange, id }: { value: OrderMethod; onChange: (method: OrderMethod) => void; id: string }) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() => ORDER_METHODS.indexOf(value));
  const rootRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  useEffect(() => {
    if (!open) return;
    const selectedIndex = ORDER_METHODS.indexOf(value);
    window.requestAnimationFrame(() => optionRefs.current[selectedIndex]?.focus());
  }, [open, value]);

  const choose = (method: OrderMethod) => {
    setActiveIndex(ORDER_METHODS.indexOf(method));
    onChange(method);
    setOpen(false);
  };

  const toggle = () => {
    if (!open) setActiveIndex(ORDER_METHODS.indexOf(value));
    setOpen((current) => !current);
  };

  const openFromTrigger = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
      event.preventDefault();
      setActiveIndex(ORDER_METHODS.indexOf(value));
      setOpen(true);
    }
  };

  const handleOptionKey = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowDown") nextIndex = (index + 1) % ORDER_METHODS.length;
    else if (event.key === "ArrowUp") nextIndex = (index - 1 + ORDER_METHODS.length) % ORDER_METHODS.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = ORDER_METHODS.length - 1;
    else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      rootRef.current?.querySelector<HTMLButtonElement>("[aria-haspopup='listbox']")?.focus();
      return;
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(ORDER_METHODS[index]);
      return;
    } else return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    optionRefs.current[nextIndex]?.focus();
  };

  return (
    <div className={styles.methodDropdown} ref={rootRef}>
      <button
        type="button"
        className={styles.methodTrigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-options`}
        onClick={toggle}
        onKeyDown={openFromTrigger}
      >
        <span>{value}</span><ChevronDown aria-hidden="true" />
      </button>
      {open ? (
        <div className={styles.methodOptions} role="listbox" id={`${id}-options`} aria-label="Order method">
          {ORDER_METHODS.map((method, index) => (
            <button
              type="button"
              role="option"
              aria-selected={method === value}
              className={index === activeIndex ? styles.activeMethodOption : undefined}
              key={method}
              ref={(node) => { optionRefs.current[index] = node; }}
              onClick={() => choose(method)}
              onKeyDown={(event) => handleOptionKey(event, index)}
            >
              <span>{method}</span>{method === value ? <Check aria-hidden="true" /> : <span aria-hidden="true" />}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function DemoToolbar() {
  return (
    <div className={styles.demoToolbar}>
      <a href={getSitePath("/work")}><ArrowLeft aria-hidden="true" /><span>Back to Work</span></a>
      <strong>ILBATECH</strong>
      <span>Restaurant Ordering Demo</span>
    </div>
  );
}

function RestaurantHeader({ bagCount, hasReceipt, onMenu, onBag, onReceipt }: {
  bagCount: number;
  hasReceipt: boolean;
  onMenu: () => void;
  onBag: () => void;
  onReceipt: () => void;
}) {
  return (
    <header className={styles.restaurantHeader}>
      <div className={styles.headerInner}>
        <button className={styles.restaurantIdentity} type="button" onClick={onMenu} aria-label="THE TABLE menu">
          <span className={styles.identityIcon}><UtensilsCrossed aria-hidden="true" /></span>
          <span><strong>THE TABLE</strong><small>KITCHEN &amp; DINING</small></span>
        </button>
        <div className={styles.headerActions}>
          {hasReceipt ? (
            <button className={styles.headerIconButton} type="button" onClick={onReceipt} aria-label="View latest order status">
              <ReceiptText aria-hidden="true" />
            </button>
          ) : null}
          <button className={styles.headerIconButton} type="button" onClick={onBag} aria-label={`Open shopping bag, ${bagCount} ${bagCount === 1 ? "item" : "items"}`}>
            <ShoppingBag aria-hidden="true" />
            {bagCount ? <span className={styles.bagCount}>{bagCount}</span> : null}
          </button>
        </div>
      </div>
    </header>
  );
}

function QuantityControl({ value, onChange, allowZero = false, label }: { value: number; onChange: (value: number) => void; allowZero?: boolean; label: string }) {
  const minimum = allowZero ? 0 : 1;
  return (
    <div className={styles.quantityControl} aria-label={label}>
      <button type="button" onClick={() => onChange(Math.max(minimum, value - 1))} aria-label={`Decrease ${label}`}><Minus aria-hidden="true" /></button>
      <span aria-live="polite">{value}</span>
      <button type="button" onClick={() => onChange(value + 1)} aria-label={`Increase ${label}`}><Plus aria-hidden="true" /></button>
    </div>
  );
}

function ItemDescription({ item, includeNotes = true }: { item: CartItem; includeNotes?: boolean }) {
  const details = itemDetails(item);
  return (
    <div className={styles.itemDescription}>
      <span>{details.length ? details.join(" · ") : "Standard"}</span>
      {includeNotes && item.notes ? <span>Note: {item.notes}</span> : null}
    </div>
  );
}

function OrderTotals({ subtotalCents, feeCents, totalCents }: { subtotalCents: number; feeCents: number; totalCents: number }) {
  return (
    <dl className={styles.totals}>
      <div><dt>Subtotal</dt><dd>{formatRestaurantMoney(subtotalCents)}</dd></div>
      {feeCents ? <div><dt>Delivery fee</dt><dd>{formatRestaurantMoney(feeCents)}</dd></div> : null}
      <div className={styles.totalRow}><dt>Total</dt><dd>{formatRestaurantMoney(totalCents)}</dd></div>
    </dl>
  );
}

export function RestaurantOrderingShowcase() {
  const [screen, setScreen] = useState<Screen>("Menu");
  const [orderMethod, setOrderMethodState] = useState<OrderMethod>("Dine-in");
  const [category, setCategory] = useState<RestaurantCategory>("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [notice, setNotice] = useState("");
  const [selectedDishId, setSelectedDishId] = useState("");
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [customizeOrigin, setCustomizeOrigin] = useState<"Menu" | "Bag">("Menu");
  const [selectedOptionIds, setSelectedOptionIds] = useState<string[]>([]);
  const [drinkChoice, setDrinkChoice] = useState("Cola");
  const [notes, setNotes] = useState("");
  const [customQuantity, setCustomQuantity] = useState(1);
  const [ingredientsOpen, setIngredientsOpen] = useState(false);
  const [details, setDetails] = useState<CheckoutDetails>(DEFAULT_DETAILS);
  const [payment, setPayment] = useState(defaultPayment("Dine-in"));
  const [latestOrder, setLatestOrder] = useState<PlacedOrder | null>(null);
  const [nextOrderNumber, setNextOrderNumber] = useState(1042);
  const nextCartKey = useRef(1);

  const selectedDish = dishById(selectedDishId);
  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalCents = cart.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);
  const feeCents = orderMethod === "Delivery" && cart.length ? 200 : 0;
  const totalCents = subtotalCents + feeCents;
  const phoneValid = details.phone.replace(/\D/g, "").length >= 7;
  const checkoutValid = cart.length > 0 && (
    (orderMethod === "Dine-in" && Boolean(details.tableNumber)) ||
    (orderMethod === "Pickup" && Boolean(details.name.trim()) && phoneValid) ||
    (orderMethod === "Delivery" && Boolean(details.name.trim()) && phoneValid && Boolean(details.address.trim()))
  );

  const visibleDishes = useMemo(() => {
    const query = search.trim().toLowerCase();
    return DISHES.filter((dish) => {
      const matchesCategory = category === "All" || dish.category === category;
      const matchesSearch = !query || `${dish.name} ${dish.description}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const go = (next: Screen) => {
    setScreen(next);
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
  };

  const changeOrderMethod = (method: OrderMethod) => {
    setOrderMethodState(method);
    setPayment(defaultPayment(method));
  };

  const openDish = (dish: Dish, origin: "Menu" | "Bag", item?: CartItem) => {
    setSelectedDishId(dish.id);
    setEditingKey(item?.key ?? null);
    setCustomizeOrigin(origin);
    setSelectedOptionIds(item?.optionIds ?? []);
    setDrinkChoice(item?.drinkChoice ?? dish.drinkChoices?.[0] ?? "Cola");
    setNotes(item?.notes ?? "");
    setCustomQuantity(item?.quantity ?? 1);
    setIngredientsOpen(false);
    go("Customize");
  };

  const closeCustomization = () => go(customizeOrigin);

  const saveCustomizedItem = () => {
    if (!selectedDish) return;
    const normalizedNotes = notes.trim();
    const key = editingKey ?? `${selectedDish.id}-${nextCartKey.current++}`;
    const newItem: CartItem = {
      key,
      dishId: selectedDish.id,
      quantity: customQuantity,
      optionIds: [...selectedOptionIds],
      drinkChoice: selectedDish.drinkChoices ? drinkChoice : undefined,
      notes: normalizedNotes,
      unitPriceCents: itemUnitPrice(selectedDish, selectedOptionIds),
    };
    setCart((current) => {
      if (editingKey) return current.map((item) => item.key === editingKey ? newItem : item);
      const match = current.find((item) => itemSignature(item) === itemSignature(newItem));
      if (match) return current.map((item) => item.key === match.key ? { ...item, quantity: item.quantity + newItem.quantity } : item);
      return [...current, newItem];
    });
    setNotice(`${selectedDish.name} ${editingKey ? "updated" : "added to your bag"}.`);
    go(customizeOrigin);
  };

  const updateCartQuantity = (key: string, quantity: number) => {
    setCart((current) => quantity <= 0 ? current.filter((item) => item.key !== key) : current.map((item) => item.key === key ? { ...item, quantity } : item));
  };

  const placeOrder = () => {
    if (!checkoutValid) return;
    const snapshot: PlacedOrder = {
      number: nextOrderNumber,
      method: orderMethod,
      details: { ...details },
      payment,
      items: cart.map((item) => ({ ...item, optionIds: [...item.optionIds] })),
      subtotalCents,
      feeCents,
      totalCents,
      statusIndex: 0,
    };
    setLatestOrder(snapshot);
    setNextOrderNumber((number) => number + 1);
    setCart([]);
    go("Confirmation");
  };

  const resetDemo = () => {
    setScreen("Menu");
    setOrderMethodState("Dine-in");
    setCategory("All");
    setSearch("");
    setCart([]);
    setNotice("");
    setSelectedDishId("");
    setEditingKey(null);
    setCustomizeOrigin("Menu");
    setSelectedOptionIds([]);
    setDrinkChoice("Cola");
    setNotes("");
    setCustomQuantity(1);
    setIngredientsOpen(false);
    setDetails(DEFAULT_DETAILS);
    setPayment(defaultPayment("Dine-in"));
    setLatestOrder(null);
    setNextOrderNumber(1042);
    nextCartKey.current = 1;
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const renderMenu = () => {
    const grouped = RESTAURANT_CATEGORIES.slice(1).map((name) => ({
      name,
      dishes: visibleDishes.filter((dish) => dish.category === name),
    })).filter((group) => group.dishes.length);

    return (
      <main className={styles.main} id="restaurant-main">
        <section className={styles.menuIntro}>
          <div><h1>Discover our menu.</h1><p>Find something you love.</p></div>
          <div className={styles.methodField}><span>Order method</span><OrderMethodDropdown id="menu-order-method" value={orderMethod} onChange={changeOrderMethod} /></div>
        </section>

        {notice ? <div className={styles.notice} role="status"><span>{notice}</span><button type="button" aria-label="Dismiss notification" onClick={() => setNotice("")}><X /></button></div> : null}

        <label className={styles.searchField}>
          <Search aria-hidden="true" />
          <span className={styles.srOnly}>Search dishes</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search dishes..." />
          {search ? <button type="button" onClick={() => setSearch("")} aria-label="Clear search"><X /></button> : null}
        </label>

        <nav className={styles.categoryRail} aria-label="Menu categories">
          {RESTAURANT_CATEGORIES.map((name) => {
            const Icon = CATEGORY_ICONS[name];
            return <button type="button" className={category === name ? styles.activeCategory : undefined} aria-pressed={category === name} key={name} onClick={() => setCategory(name)}><Icon aria-hidden="true" /><span>{name}</span></button>;
          })}
        </nav>

        {grouped.length ? grouped.map((group) => (
          <section className={styles.menuSection} key={group.name}>
            <div className={styles.sectionHeading}><h2>{group.name}</h2><span>{group.dishes.length} {group.dishes.length === 1 ? "dish" : "dishes"}</span></div>
            <div className={styles.menuGrid}>
              {group.dishes.map((dish) => (
                <button className={styles.dishCard} type="button" key={dish.id} onClick={() => openDish(dish, "Menu")}>
                  <span className={styles.cardImage}><Image src={dish.image} alt={dish.alt} fill unoptimized loading={dish.id === "french-fries" ? "eager" : "lazy"} sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 380px" /></span>
                  <span className={styles.cardBody}>
                    <strong>{dish.name}</strong>
                    <span>{dish.description}</span>
                    <span className={styles.cardFooter}><b>{formatRestaurantMoney(dish.priceCents)}</b><i aria-hidden="true"><Plus /></i></span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        )) : (
          <section className={styles.emptySearch}>
            <Search aria-hidden="true" /><h2>No dishes found.</h2><p>Try another search or category.</p>
            <button type="button" className={styles.secondaryButton} onClick={() => { setSearch(""); setCategory("All"); }}>Clear filters</button>
          </section>
        )}
      </main>
    );
  };

  const renderCustomization = () => {
    if (!selectedDish) return null;
    const unitPriceCents = itemUnitPrice(selectedDish, selectedOptionIds);
    return (
      <main className={`${styles.main} ${styles.narrowMain}`}>
        <div className={styles.viewTopline}>
          <button type="button" className={styles.textButton} onClick={closeCustomization}><ArrowLeft /> Back to {customizeOrigin === "Bag" ? "your order" : "menu"}</button>
          <button type="button" className={styles.closeButton} onClick={closeCustomization} aria-label="Close item customization"><X /></button>
        </div>
        <section className={styles.customizeLayout}>
          <div className={styles.customImage}><Image src={selectedDish.image} alt={selectedDish.alt} fill unoptimized sizes="(max-width: 700px) 100vw, 230px" priority /></div>
          <div className={styles.customContent}>
            <span className={styles.eyebrow}>{selectedDish.category}</span>
            <div className={styles.customTitle}><h1>{selectedDish.name}</h1><strong>{formatRestaurantMoney(selectedDish.priceCents)}</strong></div>
            <p>{selectedDish.description}</p>

            <div className={styles.ingredientsBox}>
              <button type="button" onClick={() => setIngredientsOpen((current) => !current)} aria-expanded={ingredientsOpen}>
                <span><Info aria-hidden="true" />Ingredients &amp; allergens</span>{ingredientsOpen ? <ChevronUp /> : <ChevronDown />}
              </button>
              {ingredientsOpen ? <div><p><strong>Ingredients:</strong> {selectedDish.ingredients}</p><p><strong>Allergens:</strong> {selectedDish.allergens}</p><p className={styles.disclosure}>Illustrative recipe information only. Allergens and cross-contact have not been verified.</p></div> : null}
            </div>

            {selectedDish.drinkChoices ? (
              <fieldset className={styles.optionGroup}>
                <legend>Choose your drink <span>Required</span></legend>
                {selectedDish.drinkChoices.map((choice) => <label key={choice}><input type="radio" name="drink-choice" value={choice} checked={drinkChoice === choice} onChange={() => setDrinkChoice(choice)} /><span>{choice}</span></label>)}
              </fieldset>
            ) : null}

            <fieldset className={styles.optionGroup}>
              <legend>Customize your item <span>Optional</span></legend>
              {selectedDish.options.map((option) => (
                <label key={option.id}>
                  <input type="checkbox" checked={selectedOptionIds.includes(option.id)} onChange={(event) => setSelectedOptionIds((current) => event.target.checked ? [...current, option.id] : current.filter((id) => id !== option.id))} />
                  <span>{option.label}</span><b>{option.priceCents ? `+${formatRestaurantMoney(option.priceCents)}` : "Free"}</b>
                </label>
              ))}
            </fieldset>

            <label className={styles.notesField}><span>Special instructions <small>Optional</small></span><textarea value={notes} onChange={(event) => setNotes(event.target.value)} maxLength={180} placeholder="Any special requests?" /></label>
            <div className={styles.customActionRow}>
              <QuantityControl value={customQuantity} onChange={setCustomQuantity} label={`${selectedDish.name} quantity`} />
              <button className={styles.primaryButton} type="button" onClick={saveCustomizedItem}><span>{editingKey ? "Save changes" : "Add to bag"}</span><b>{formatRestaurantMoney(unitPriceCents * customQuantity)}</b></button>
            </div>
          </div>
        </section>
      </main>
    );
  };

  const renderBag = () => (
    <main className={styles.main}>
      <div className={styles.viewTopline}><button type="button" className={styles.textButton} onClick={() => go("Menu")}><ArrowLeft /> Continue browsing</button></div>
      <section className={styles.pageIntro}><div><h1>Your order</h1><p>{bagCount} {bagCount === 1 ? "item" : "items"}</p></div></section>
      {!cart.length ? (
        <section className={styles.emptyBag}><span><ShoppingBag aria-hidden="true" /></span><h2>Your bag is empty.</h2><p>Find your favorites on the menu.</p><button className={styles.primaryButton} type="button" onClick={() => go("Menu")}>Explore menu</button></section>
      ) : (
        <div className={styles.orderLayout}>
          <section className={styles.cartItems} aria-label="Shopping bag items">
            {cart.map((item) => {
              const dish = dishById(item.dishId)!;
              return (
                <article className={styles.cartItem} key={item.key}>
                  <div className={styles.cartItemImage}><Image src={dish.image} alt="" fill unoptimized sizes="100px" /></div>
                  <div className={styles.cartItemMain}>
                    <div><h2>{dish.name}</h2><strong>{formatRestaurantMoney(item.unitPriceCents * item.quantity)}</strong></div>
                    <ItemDescription item={item} />
                    <div className={styles.cartItemActions}>
                      <QuantityControl value={item.quantity} allowZero onChange={(value) => updateCartQuantity(item.key, value)} label={`${dish.name} quantity`} />
                      <button type="button" className={styles.editButton} onClick={() => openDish(dish, "Bag", item)}>Edit</button>
                      <button type="button" className={styles.removeButton} aria-label={`Remove ${dish.name}`} onClick={() => updateCartQuantity(item.key, 0)}><Trash2 /></button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
          <aside className={styles.summaryPanel}>
            <h2>Order summary</h2>
            <div className={styles.summaryMethod}><span>Order method</span><OrderMethodDropdown id="bag-order-method" value={orderMethod} onChange={changeOrderMethod} /></div>
            <OrderTotals subtotalCents={subtotalCents} feeCents={feeCents} totalCents={totalCents} />
            <button className={styles.primaryButton} type="button" disabled={!cart.length} onClick={() => go("Checkout")}><span>Checkout</span><ArrowRight /></button>
          </aside>
        </div>
      )}
    </main>
  );

  const updateDetail = (field: keyof CheckoutDetails, value: string) => setDetails((current) => ({ ...current, [field]: value }));

  const renderCheckout = () => (
    <main className={styles.main}>
      <div className={styles.viewTopline}><button type="button" className={styles.textButton} onClick={() => go("Bag")}><ArrowLeft /> Back to your order</button></div>
      <div className={styles.progress} aria-label="Checkout progress"><span>Menu</span><ArrowRight /><span>Your order</span><ArrowRight /><strong>Checkout</strong></div>
      <section className={styles.pageIntro}><div><h1>Checkout</h1><p>Complete your demo order.</p></div></section>
      <div className={styles.checkoutLayout}>
        <div className={styles.checkoutForms}>
          <section className={styles.formPanel}>
            <h2>Order details</h2>
            <fieldset className={styles.methodRadios}>
              <legend className={styles.srOnly}>Order method</legend>
              {ORDER_METHODS.map((method) => <label key={method}><input type="radio" name="checkout-method" checked={orderMethod === method} onChange={() => changeOrderMethod(method)} /><span>{method}</span></label>)}
            </fieldset>
            {orderMethod === "Dine-in" ? (
              <div className={styles.formGrid}>
                <label><span>Table number <b>*</b></span><select value={details.tableNumber} onChange={(event) => updateDetail("tableNumber", event.target.value)} required><option value="">Select a table</option>{TABLES.map((table) => <option value={table} key={table}>Table {table}</option>)}</select></label>
                <label><span>Name <small>Optional</small></span><input value={details.name} onChange={(event) => updateDetail("name", event.target.value)} autoComplete="name" /></label>
              </div>
            ) : null}
            {orderMethod === "Pickup" ? (
              <div className={styles.formGrid}>
                <label><span>Full name <b>*</b></span><input value={details.name} onChange={(event) => updateDetail("name", event.target.value)} autoComplete="name" required /></label>
                <label><span>Phone number <b>*</b></span><input type="tel" value={details.phone} onChange={(event) => updateDetail("phone", event.target.value)} autoComplete="tel" required /></label>
                <label className={styles.fullField}><span>Pickup time <b>*</b></span><select value={details.pickupTime} onChange={(event) => updateDetail("pickupTime", event.target.value)}>{PICKUP_TIMES.map((time) => <option key={time}>{time}</option>)}</select></label>
              </div>
            ) : null}
            {orderMethod === "Delivery" ? (
              <div className={styles.formGrid}>
                <label><span>Full name <b>*</b></span><input value={details.name} onChange={(event) => updateDetail("name", event.target.value)} autoComplete="name" required /></label>
                <label><span>Phone number <b>*</b></span><input type="tel" value={details.phone} onChange={(event) => updateDetail("phone", event.target.value)} autoComplete="tel" required /></label>
                <label className={styles.fullField}><span>Delivery address <b>*</b></span><input value={details.address} onChange={(event) => updateDetail("address", event.target.value)} autoComplete="street-address" required /></label>
                <label className={styles.fullField}><span>Delivery instructions <small>Optional</small></span><textarea value={details.deliveryInstructions} onChange={(event) => updateDetail("deliveryInstructions", event.target.value)} placeholder="Building, floor or delivery note" /></label>
              </div>
            ) : null}
          </section>

          <section className={styles.formPanel}>
            <h2>Payment</h2>
            <div className={styles.paymentOptions}>
              {paymentOptions(orderMethod).map((option) => <label key={option}><input type="radio" name="payment" checked={payment === option} onChange={() => setPayment(option)} /><span><strong>{option}</strong>{option.includes("Card") ? <small>Demo option</small> : null}</span></label>)}
            </div>
            {payment === "Card payment (demo)" ? <p className={styles.cardDisclosure}><Info /> Simulated payment. No card details are required.</p> : null}
          </section>
        </div>

        <aside className={styles.summaryPanel}>
          <h2>Order summary</h2>
          <div className={styles.checkoutItems}>
            {cart.map((item) => { const dish = dishById(item.dishId)!; return <div key={item.key}><span><strong>{item.quantity} × {dish.name}</strong><ItemDescription item={item} /></span><b>{formatRestaurantMoney(item.unitPriceCents * item.quantity)}</b></div>; })}
          </div>
          <OrderTotals subtotalCents={subtotalCents} feeCents={feeCents} totalCents={totalCents} />
          {!checkoutValid ? <p className={styles.validationMessage}>Complete the required details to continue.</p> : null}
          <button className={styles.primaryButton} type="button" disabled={!checkoutValid} onClick={placeOrder}><span>Place order</span><ArrowRight /></button>
          <p className={styles.demoDisclosure}>Demo only. Use sample details. No real order or payment is processed.</p>
        </aside>
      </div>
    </main>
  );

  const advanceStatus = () => setLatestOrder((order) => order ? { ...order, statusIndex: Math.min(3, order.statusIndex + 1) } : order);

  const renderConfirmation = () => {
    if (!latestOrder) return null;
    const stages = latestOrder.method === "Delivery" ? ["Received", "Preparing", "On the way", "Completed"] : ["Received", "Preparing", "Ready", "Completed"];
    const estimate = latestOrder.method === "Dine-in" ? "15–25 min" : latestOrder.method === "Delivery" ? "30–45 min" : latestOrder.details.pickupTime === "As soon as possible" ? "15–25 min" : latestOrder.details.pickupTime;
    return (
      <main className={`${styles.main} ${styles.confirmationMain}`}>
        <section className={styles.confirmationHero}>
          <span><CheckCircle2 aria-hidden="true" /></span><h1>Order received!</h1><p>Your demo order has been placed successfully.</p><strong>#{latestOrder.number}</strong>
        </section>
        <section className={styles.orderDetailsPanel}>
          <div className={styles.orderMeta}>
            <span><small>Order method</small><strong>{latestOrder.method}</strong></span>
            {latestOrder.method === "Dine-in" ? <span><small>Table</small><strong>{latestOrder.details.tableNumber}</strong></span> : null}
            {latestOrder.method === "Pickup" ? <span><small>Pickup time</small><strong>{latestOrder.details.pickupTime}</strong></span> : null}
            {latestOrder.method === "Delivery" ? <span><small>Delivery address</small><strong>{latestOrder.details.address}</strong></span> : null}
            <span><small>Estimated time</small><strong>{estimate}</strong></span>
          </div>
          <div className={styles.confirmationItems}>
            {latestOrder.items.map((item) => { const dish = dishById(item.dishId)!; return <div key={item.key}><span><strong>{item.quantity} × {dish.name}</strong><ItemDescription item={item} /></span><b>{formatRestaurantMoney(item.unitPriceCents * item.quantity)}</b></div>; })}
          </div>
          <OrderTotals subtotalCents={latestOrder.subtotalCents} feeCents={latestOrder.feeCents} totalCents={latestOrder.totalCents} />
          <div className={styles.paymentSummary}><span>Payment</span><strong>{latestOrder.payment}</strong></div>
        </section>

        <section className={styles.trackingPanel}>
          <div><span className={styles.eyebrow}>SIMULATED ORDER STATUS</span><h2>{stages[latestOrder.statusIndex]}</h2></div>
          <div className={styles.trackingSteps}>
            {stages.map((stage, index) => <div className={index <= latestOrder.statusIndex ? styles.reachedStep : undefined} key={stage}><span>{index < latestOrder.statusIndex ? <Check /> : index + 1}</span><small>{stage}</small></div>)}
          </div>
          <button className={styles.secondaryButton} type="button" onClick={advanceStatus} disabled={latestOrder.statusIndex === 3}>Simulate next order status</button>
          <p>This control simulates progress locally; no kitchen or delivery service is connected.</p>
        </section>
        <div className={styles.confirmationActions}><button className={styles.primaryButton} type="button" onClick={() => go("Menu")}>Back to menu</button><p>No actual restaurant has received this order.</p></div>
      </main>
    );
  };

  return (
    <div className={styles.restaurantApp}>
      <DemoToolbar />
      <RestaurantHeader bagCount={bagCount} hasReceipt={Boolean(latestOrder)} onMenu={() => go("Menu")} onBag={() => go("Bag")} onReceipt={() => go("Confirmation")} />
      {screen === "Menu" ? renderMenu() : null}
      {screen === "Customize" ? renderCustomization() : null}
      {screen === "Bag" ? renderBag() : null}
      {screen === "Checkout" ? renderCheckout() : null}
      {screen === "Confirmation" ? renderConfirmation() : null}
      <footer className={styles.footer}>
        <div><span><strong>THE TABLE</strong><small>Designed by ILBATECH</small></span><span className={styles.footerDivider} aria-hidden="true" /><span>© 2026 · Fictional restaurant demo</span><button type="button" onClick={resetDemo}><RotateCcw /> Reset demo</button></div>
      </footer>
    </div>
  );
}
