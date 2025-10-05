"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/data/comics";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/contexts/ToastContext";
import { CreditCard, Package, ShoppingCart, ArrowLeft, Lock, ChevronLeft, ChevronRight, Check } from "lucide-react";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<'mobile_money' | 'cash_on_delivery'>('mobile_money');
  const [currentStep, setCurrentStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "+256",
    region: "",
    district: "",
    landmark: "",
  });

  const steps = [
    { id: 1, title: "Shipping Info", icon: Package },
    { id: 2, title: "Payment Method", icon: CreditCard },
    { id: 3, title: "Order Summary", icon: ShoppingCart }
  ];

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return form.name && form.email && form.phone && form.region && form.district && form.landmark;
      case 2:
        return paymentMethod;
      case 3:
        return items.length > 0;
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (currentStep < 3 && isStepValid(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Uganda regions and cities data
  const regions = [
    { id: '', label: 'Please select region', cities: [] },
    { id: '2', label: 'Eastern Region', cities: [
      { id: '430', label: 'Bugembe' }, { id: '49', label: 'Bugiri' }, { id: '53', label: 'Busia' },
      { id: '434', label: 'Buwenge' }, { id: '56', label: 'Iganga' }, { id: '436', label: 'Irundu' },
      { id: '57', label: 'Jinja' }, { id: '437', label: 'Kagulu' }, { id: '60', label: 'Kamuli' },
      { id: '435', label: 'Kidera' }, { id: '64', label: 'Kumi' }, { id: '69', label: 'Mbale' },
      { id: '429', label: 'Mbikko' }, { id: '438', label: 'Namungalwa' }, { id: '73', label: 'Pallisa' },
      { id: '74', label: 'Serere' }, { id: '75', label: 'Sironko' }, { id: '76', label: 'Soroti' },
      { id: '77', label: 'Tororo' },
    ]},
    { id: '8', label: 'Entebbe Area', cities: [
      { id: '257', label: 'Abayita Ababiri' }, { id: '408', label: 'Akright City - Entebbe' },
      { id: '258', label: 'Banga' }, { id: '259', label: 'Bugonga' }, { id: '260', label: 'Entebbe Market Area' },
      { id: '261', label: 'Entebbe Town' }, { id: '262', label: 'Katabi' }, { id: '362', label: 'Kisubi' },
      { id: '360', label: 'Kitala' }, { id: '402', label: 'Kitende' }, { id: '263', label: 'Kitoro' },
      { id: '264', label: 'Kitubulu' }, { id: '308', label: 'Kiwafu - entebbe' }, { id: '266', label: 'Lunyo' },
      { id: '267', label: 'Manyago' }, { id: '268', label: 'Nakiwogo' }, { id: '361', label: 'Namulanda' },
      { id: '269', label: 'Nkumba' }, { id: '270', label: 'Nsamizi' },
    ]},
    { id: '5', label: 'Kampala Region', cities: [
      { id: '213', label: 'Bakuli' }, { id: '172', label: 'Banda' }, { id: '174', label: 'Bugolobi' },
      { id: '176', label: 'Bukasa' }, { id: '197', label: 'Bukesa' }, { id: '146', label: 'Bukoto' },
      { id: '236', label: 'Bulenga' }, { id: '239', label: 'Bunamwaya' }, { id: '177', label: 'Bunga' },
      { id: '192', label: 'Busega' }, { id: '153', label: 'Butabika' }, { id: '237', label: 'Buwate' },
      { id: '178', label: 'Buziga' }, { id: '218', label: 'Bwaise' }, { id: '156', label: 'Bweyogerere' },
      { id: '231', label: 'Central Business District' }, { id: '310', label: 'Down Town Kampala' },
      { id: '179', label: 'Ggaba' }, { id: '180', label: 'Kabalagala' }, { id: '162', label: 'Kabojja' },
      { id: '214', label: 'Kabowa' }, { id: '191', label: 'Kabuusu' }, { id: '158', label: 'Kagoma' },
      { id: '219', label: 'Kalerwe' }, { id: '142', label: 'Kampala Industrial Area' }, { id: '139', label: 'Kamwokya' },
      { id: '181', label: 'Kansanga' }, { id: '224', label: 'Kanyanya' }, { id: '194', label: 'Kasubi' },
      { id: '182', label: 'Katwe' }, { id: '215', label: 'Kawaala' }, { id: '328', label: 'kawanda / Kagoma' },
      { id: '220', label: 'Kawempe' }, { id: '212', label: 'Kazo' }, { id: '241', label: 'Kibiri' },
      { id: '183', label: 'Kibuli' }, { id: '184', label: 'Kibuye' }, { id: '252', label: 'Kigowa' },
      { id: '225', label: 'Kikaya' }, { id: '254', label: 'Kikoni' }, { id: '253', label: 'Kinawataka' },
      { id: '238', label: 'Kira' }, { id: '155', label: 'Kireka' }, { id: '159', label: 'Kirinya' },
      { id: '152', label: 'Kirombe' }, { id: '221', label: 'Kisaasi' }, { id: '140', label: 'Kisenyi' },
      { id: '244', label: 'Kisugu' }, { id: '251', label: 'Kitante' }, { id: '195', label: 'Kitebi' },
      { id: '144', label: 'Kitintale' }, { id: '154', label: 'Kiwatule' }, { id: '138', label: 'Kololo' },
      { id: '168', label: 'Komamboga' }, { id: '169', label: 'Kulambiro' }, { id: '161', label: 'Kyaliwajjala' },
      { id: '170', label: 'Kyambogo' }, { id: '145', label: 'Kyanja' }, { id: '222', label: 'Kyebando' },
      { id: '235', label: 'Kyengera' }, { id: '163', label: 'Lubowa' }, { id: '216', label: 'Lubya' },
      { id: '164', label: 'Lugala' }, { id: '223', label: 'Lugoba' }, { id: '143', label: 'Lugogo' },
      { id: '200', label: 'Lusaze' }, { id: '242', label: 'Luwafu' }, { id: '151', label: 'Luzira' },
      { id: '165', label: 'Lweza' }, { id: '157', label: 'Maganjo' }, { id: '226', label: 'Makerere' },
      { id: '185', label: 'Makindye' }, { id: '201', label: 'Masanafu' }, { id: '247', label: 'Mbalwa' },
      { id: '147', label: 'Mbuya' }, { id: '229', label: 'Mengo' }, { id: '246', label: 'Mpanga' },
      { id: '227', label: 'Mpererwe' }, { id: '228', label: 'Mulago' }, { id: '186', label: 'Munyonyo' },
      { id: '203', label: 'Mutundwe' }, { id: '148', label: 'Mutungo' }, { id: '187', label: 'Muyenga' },
      { id: '249', label: 'Naalya' }, { id: '173', label: 'Nabisunsa' }, { id: '370', label: 'Nabweru' },
      { id: '171', label: 'Naguru' }, { id: '166', label: 'Najjanankumbi' }, { id: '167', label: 'Najjera' },
      { id: '136', label: 'Nakasero' }, { id: '149', label: 'Nakawa' }, { id: '141', label: 'Nakivubo' },
      { id: '208', label: 'Nalukolongo' }, { id: '314', label: 'Namasuba' }, { id: '196', label: 'Namirembe' },
      { id: '311', label: 'Namugongo' }, { id: '199', label: 'Namungoona' }, { id: '188', label: 'Namuwongo' },
      { id: '209', label: 'Nankulabye' }, { id: '233', label: 'Nansana' }, { id: '205', label: 'Nateete' },
      { id: '206', label: 'Ndeeba' }, { id: '189', label: 'Nsambya' }, { id: '150', label: 'Ntinda' },
      { id: '217', label: 'Nyanama' }, { id: '137', label: 'Old Kampala' }, { id: '204', label: 'Rubaga' },
      { id: '190', label: 'Salaama' }, { id: '248', label: 'Seguku' }, { id: '312', label: 'Sonde' },
      { id: '207', label: 'Wakaliga' }, { id: '211', label: 'Wandegeya' }, { id: '210', label: 'Wankulukuku' },
      { id: '230', label: 'Zana' },
    ]},
    { id: '3', label: 'Northern Region', cities: [
      { id: '80', label: 'Adjumani' }, { id: '87', label: 'Arua' }, { id: '89', label: 'Gulu' },
      { id: '427', label: 'Kalongo' }, { id: '91', label: 'Kitgum' }, { id: '92', label: 'Koboko' },
      { id: '96', label: 'Lira' }, { id: '99', label: 'Moyo' }, { id: '102', label: 'Nebbi' },
      { id: '105', label: 'Oyam' }, { id: '106', label: 'Pader' }, { id: '428', label: 'Patongo' },
    ]},
    { id: '7', label: 'Rest Of Central Region', cities: [
      { id: '431', label: 'Busunju' }, { id: '432', label: 'Bwikwe' }, { id: '294', label: 'Gayaza' },
      { id: '295', label: 'Kajjansi' }, { id: '433', label: 'Kalagi' }, { id: '297', label: 'Kasangati' },
      { id: '277', label: 'Kayunga' }, { id: '278', label: 'Kiboga' }, { id: '299', label: 'Kikajjo' },
      { id: '301', label: 'lugazi' }, { id: '280', label: 'Luweero' }, { id: '283', label: 'Masaka' },
      { id: '302', label: 'Matugga' }, { id: '284', label: 'Mityana' }, { id: '285', label: 'Mpigi' },
      { id: '286', label: 'Mubende' }, { id: '417', label: 'Mukono / Town Area' }, { id: '398', label: 'Namanve' },
      { id: '304', label: 'Nsangi' }, { id: '306', label: 'Nsasa' }, { id: '307', label: 'Seeta' },
      { id: '292', label: 'Wakiso' }, { id: '305', label: 'wampewo' },
    ]},
    { id: '4', label: 'Western Region', cities: [
      { id: '113', label: 'Bushenyi' }, { id: '405', label: 'Bweyale' }, { id: '114', label: 'Hoima' },
      { id: '115', label: 'Ibanda' }, { id: '117', label: 'Kabale' }, { id: '315', label: 'Kabarole (Fort Portal)' },
      { id: '387', label: 'Kagadi' }, { id: '121', label: 'Kasese' }, { id: '125', label: 'Kisoro' },
      { id: '126', label: 'Kyegegwa' }, { id: '127', label: 'Kyenjojo' }, { id: '128', label: 'Masindi' },
      { id: '129', label: 'Mbarara' },
    ]},
  ];

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const regionId = e.target.value;
    setForm({ ...form, region: regionId, district: '' });
  };
  const router = useRouter();
  const { success, error, info } = useToast();

  const validUGPhone = /^\+256\d{9}$/; // e.g. +2567XXXXXXXX

  const handleMobileMoneyPayment = async () => {
    try {
      info("Processing payment...", "Please wait while we initiate your mobile money payment.");
      
      const tx_ref = `yourduuka-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      const response = await fetch('/api/flutterwave', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone_number: form.phone.replace('+', ''),
          amount: subtotal,
          email: form.email,
          customer_name: form.name,
          tx_ref: tx_ref,
          customer_address: {
            region: regions.find(r => r.id === form.region)?.label || '',
            district: regions.find(r => r.id === form.region)?.cities.find(c => c.id === form.district)?.label || '',
            landmark: form.landmark
          }
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        success(
          "Payment initiated!", 
          "Please complete the payment on your mobile device. You will be redirected shortly."
        );
        // Redirect to Flutterwave payment page
        if (data.redirect_url) {
          setTimeout(() => {
            window.location.href = data.redirect_url;
          }, 2000);
        }
      } else {
        throw new Error(data.error || 'Payment initiation failed');
      }
    } catch (err: any) {
      error("Payment failed", err.message || "Unable to process mobile money payment. Please try again.");
    }
  };

  const onPay = async () => {
    setMessage("");
    if (!validUGPhone.test(form.phone)) {
      setMessage("Enter a valid Ugandan phone number in +256 format (e.g., +2567XXXXXXXX)");
      error("Invalid phone number", "Please enter a valid Ugandan phone number");
      return;
    }
    if (!form.name || !form.email || !form.region || !form.district || !form.landmark) {
      setMessage("Please fill in all required fields");
      error("Missing information", "Please fill in all required fields");
      return;
    }
    
    // Force Mobile Money payment - Cash on Delivery is disabled
    if (paymentMethod !== 'mobile_money') {
      setMessage("Mobile Money payment is required. Cash on Delivery is currently unavailable.");
      error("Payment method unavailable", "Please use Mobile Money payment to complete your order.");
      return;
    }
    
    await handleMobileMoneyPayment();
    return;
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link 
            href="/cart" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-200 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back to Cart</span>
          </Link>
        </div>
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <CreditCard className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Checkout</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Complete your physical comic purchase
              </p>
            </div>
          </div>
        </div>
        
        {/* Step Indicator - Mobile Only */}
        <div className="lg:hidden mb-8">
          <div className="flex items-center justify-center mb-4 px-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                    isCompleted 
                      ? 'bg-primary border-primary text-primary-foreground' 
                      : isActive 
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-muted-foreground/30 text-muted-foreground'
                  }`}>
                    {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-12 h-0.5 mx-2 ${
                      isCompleted ? 'bg-primary' : 'bg-muted-foreground/30'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
          <div className="text-center">
            <h2 className="text-lg font-semibold text-foreground">{steps[currentStep - 1].title}</h2>
            <p className="text-sm text-muted-foreground">Step {currentStep} of {steps.length}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <section className="lg:col-span-2 space-y-8">
            {message && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 shadow-sm">
                <p className="text-destructive text-sm font-medium">{message}</p>
              </div>
            )}

            {/* Shipping Information */}
            <div className={`bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 shadow-lg overflow-hidden ${
              currentStep !== 1 ? 'lg:block hidden' : ''
            }`}>
              <div className="p-6 border-b border-border/50">
                <h2 className="text-xl font-semibold text-foreground flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Package className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span>Shipping Information</span>
                    <p className="text-sm text-muted-foreground font-normal mt-1">
                      We'll deliver your physical comic books to this address
                    </p>
                  </div>
                </h2>
              </div>
              
              <form className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                  <input
                    className="w-full rounded-xl border border-border/50 bg-background/50 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all hover:border-border"
                    placeholder="Enter your full name"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                  <input
                    className="w-full rounded-xl border border-border/50 bg-background/50 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all hover:border-border"
                    placeholder="your.email@example.com"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                  <input
                    className="w-full rounded-xl border border-border/50 bg-background/50 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all hover:border-border"
                    placeholder="+256XXXXXXXX"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Region</label>
                  <select
                    className="w-full rounded-xl border border-border/50 bg-background/50 px-4 py-3 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all hover:border-border"
                    required
                    value={form.region}
                    onChange={handleRegionChange}
                  >
                    {regions.map((region) => (
                      <option key={region.id} value={region.id} disabled={region.id === ''}>
                        {region.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">District/City</label>
                  <select
                    className="w-full rounded-xl border border-border/50 bg-background/50 px-4 py-3 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all hover:border-border"
                    required
                    value={form.district}
                    onChange={(e) => setForm((f) => ({ ...f, district: e.target.value }))}
                  >
                    <option value="" disabled>Select your district/city</option>
                    {form.region && regions.find(r => r.id === form.region)?.cities.map((city) => (
                      <option key={city.id} value={city.id}>
                        {city.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-2">Delivery Address</label>
                  <input
                    className="w-full rounded-xl border border-border/50 bg-background/50 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all hover:border-border"
                    placeholder="Nearest landmark or detailed address for delivery"
                    required
                    value={form.landmark}
                    onChange={(e) => setForm((f) => ({ ...f, landmark: e.target.value }))}
                  />
                </div>
              </form>
            </div>

            {/* Payment Method Selection */}
            <div className={`bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 shadow-lg overflow-hidden ${
              currentStep !== 2 ? 'lg:block hidden' : ''
            }`}>
              <div className="p-6 border-b border-border/50">
                <h2 className="text-xl font-semibold text-foreground flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <CreditCard className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span>Payment Method</span>
                    <p className="text-sm text-muted-foreground font-normal mt-1">
                      Choose how you'd like to pay for your physical comics
                    </p>
                  </div>
                </h2>
              </div>
              
              <div className="p-6 space-y-4">
                <label className="flex items-center space-x-4 cursor-pointer bg-gradient-to-r from-primary/5 to-primary/10 border-2 border-primary/20 rounded-2xl p-6 hover:bg-primary/15 hover:border-primary/30 transition-all duration-200 group">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="mobile_money"
                    checked={paymentMethod === 'mobile_money'}
                    onChange={(e) => setPaymentMethod(e.target.value as 'mobile_money')}
                    className="text-primary w-5 h-5"
                  />
                  <div className="flex-1">
                    <div className="font-bold text-foreground flex items-center gap-3 mb-2">
                      <div className="p-2 bg-primary/20 rounded-lg">
                        <CreditCard className="w-4 h-4 text-primary" />
                      </div>
                      Uganda Mobile Money
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">Recommended</span>
                    </div>
                    <div className="text-sm text-muted-foreground">Pay with MTN Money or Airtel Money - Instant & secure payment</div>
                  </div>
                </label>
                <label className="flex items-center space-x-4 cursor-not-allowed opacity-50 bg-muted/10 border border-muted/50 rounded-2xl p-6">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash_on_delivery"
                    checked={false}
                    disabled={true}
                    className="text-muted-foreground cursor-not-allowed w-5 h-5"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-muted-foreground flex items-center gap-3 mb-2">
                      <div className="p-2 bg-muted/20 rounded-lg">
                        <Package className="w-4 h-4 text-muted-foreground" />
                      </div>
                      Cash on Delivery
                      <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full font-medium">Unavailable</span>
                    </div>
                    <div className="text-sm text-muted-foreground">Currently unavailable - Mobile Money payments only</div>
                  </div>
                </label>
              </div>
            </div>

            {/* Mobile Navigation Buttons */}
            <div className="lg:hidden flex items-center justify-between pt-6 px-4 border-t border-border/50 mt-6">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              
              {currentStep < 3 ? (
                <button
                  onClick={nextStep}
                  disabled={!isStepValid(currentStep)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-2xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  disabled={processing || items.length === 0}
                  onClick={onPay}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-2xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {processing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      Complete Order
                      <Lock className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </section>

          {/* Order Summary */}
          <aside className={`bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 shadow-xl h-fit sticky top-6 ${
            currentStep !== 3 ? 'lg:block hidden' : ''
          }`}>
            <div className="p-6 border-b border-border/50">
              <h2 className="text-xl font-semibold text-foreground flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <ShoppingCart className="w-5 h-5 text-primary" />
                </div>
                Order Summary
              </h2>
            </div>
            
            <div className="p-6">
              <div className="space-y-4 mb-6">
                {items.map((i) => (
                  <div key={i.id} className="flex gap-3 p-3 bg-muted/20 rounded-xl hover:bg-muted/30 transition-colors">
                    <div className="w-12 h-16 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Package className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground line-clamp-2 text-sm">{i.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">Physical Comic × {i.qty}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-primary text-sm">{formatPrice(i.price * i.qty)}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-primary">{formatPrice(subtotal)}</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-xl p-4 border border-green-500/20">
                  <div className="flex items-center gap-2 text-sm text-foreground mb-2">
                    <Lock className="w-4 h-4 text-green-600" />
                    <span className="font-medium">Secure checkout</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    🔒 No account required. Your physical comic order is processed securely with encrypted payment.
                  </p>
                </div>
                
                <button
                  disabled={processing || items.length === 0}
                  onClick={onPay}
                  className="w-full bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-4 rounded-2xl font-bold hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none group"
                >
                  <span className="flex items-center justify-center gap-2">
                    {processing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        Complete Order
                        <Lock className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      </>
                    )}
                  </span>
                </button>
                
                <Link 
                  href="/cart"
                  className="w-full mt-4 text-center text-primary hover:text-primary/80 transition-colors text-sm font-medium block py-2 rounded-lg hover:bg-primary/5"
                >
                  Back to Cart
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}