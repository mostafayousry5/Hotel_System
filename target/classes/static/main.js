document.addEventListener('DOMContentLoaded', function() {
    // 1. إخفاء شاشة التحميل (Loading Screen)
    const loader = document.getElementById('loading-screen');
    if(loader) {
        setTimeout(() => {
            loader.style.display = 'none';
            const content = document.getElementById('main-content');
            if(content) content.classList.remove('hidden');
        }, 1000);
    }

    // 2. زرار العودة للأعلى
    const backBtn = document.getElementById('backToTop');
    if(backBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backBtn.style.display = 'flex';
                setTimeout(() => backBtn.style.opacity = '1', 10);
            } else {
                backBtn.style.opacity = '0';
                setTimeout(() => { if(backBtn.style.opacity === '0') backBtn.style.display = 'none'; }, 300);
            }
        });
        backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // 3. --- كود الحجز (محمي بـ if) ---
    const submitBtn = document.getElementById('submitBtn'); // زرار الحجز

    if (submitBtn) { // 👈 هنا السر: لو الزرار موجود بس، نفذ الكود
        
        // إعدادات التاريخ
        var today = new Date().toISOString().split('T')[0];
        const checkin = document.getElementById('checkin');
        const checkout = document.getElementById('checkout');

        if(checkin && checkout) {
            checkin.setAttribute('min', today);
            checkout.setAttribute('min', today);

            checkin.addEventListener('change', calculatePrice);
            checkout.addEventListener('change', calculatePrice);
        }

        function calculatePrice() {
            if (checkin.value && checkout.value) {
                var start = new Date(checkin.value);
                var end = new Date(checkout.value);
                
                if (end > start) {
                    var nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
                    var total = nights * 200; // سعر ثابت أو متغير
                    
                    if(document.getElementById('nightsCount')) document.getElementById('nightsCount').textContent = nights;
                    if(document.getElementById('totalAmount')) document.getElementById('totalAmount').textContent = '$' + total;
                    if(document.getElementById('priceSummary')) document.getElementById('priceSummary').classList.add('show');
                }
            }
        }

        // عند الضغط على زر الحجز
        submitBtn.addEventListener('click', async function(e) {
            e.preventDefault();
            
            const originalText = submitBtn.textContent;
            submitBtn.textContent = "Processing...";
            submitBtn.disabled = true;

            // تجميع البيانات
            const reservationData = {
                guestName: document.getElementById('fullName') ? document.getElementById('fullName').value : "Guest",
                roomNumber: "101", 
                checkInDate: checkin.value,
                checkOutDate: checkout.value,
                nationality: "Egyptian",
                nationalId: document.getElementById('nationalId') ? document.getElementById('nationalId').value : "0000"
            };

            try {
                const response = await fetch('/api/reservations', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(reservationData)
                });

                if (response.ok) {
                    const successMsg = document.getElementById('successMessage');
                    if(successMsg) {
                        successMsg.classList.add('show');
                        setTimeout(() => successMsg.classList.remove('show'), 4000);
                    }
                    // تصفير الفورم
                    const form = document.querySelector('form');
                    if(form) form.reset();
                } else {
                    alert("❌ Failed to book.");
                }
            } catch (error) {
                console.error(error);
                alert("❌ Server Error.");
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});