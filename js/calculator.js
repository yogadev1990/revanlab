// Kalkulator Estimasi Harga Cetak 3D Transparan
(function() {
  const RATES = {
    materials: {
      PLA: { ratePerGram: 350, name: "PLA (Standard / Visual Model)" },
      PETG: { ratePerGram: 450, name: "PETG (Lab Tough / Chemical Resistant)" },
      TPU: { ratePerGram: 600, name: "TPU (Flexible Rubber-like)" }
    },
    machinePerHour: 3500, // Biaya listrik, depresiasi nozzle A1 Mini & maintenance
    baseSetupFee: 5000     // Slicing, bed prep, bed adhesive & purge
  };

  function initCalculator() {
    const weightSlider = document.getElementById('calc-weight-slider');
    const weightInput = document.getElementById('calc-weight-input');
    const timeSlider = document.getElementById('calc-time-slider');
    const timeInput = document.getElementById('calc-time-input');
    const materialSelect = document.getElementById('calc-material');
    const optEngrave = document.getElementById('calc-opt-engrave');
    const optDualColor = document.getElementById('calc-opt-dualcolor');
    const optRush = document.getElementById('calc-opt-rush');
    const orderBtn = document.getElementById('calc-wa-order-btn');

    if (!weightSlider || !weightInput) return;

    // Sync Slider & Input
    function syncWeight(fromSlider) {
      if (fromSlider) {
        weightInput.value = weightSlider.value;
      } else {
        weightSlider.value = weightInput.value;
      }
      calculateEstimate();
    }

    function syncTime(fromSlider) {
      if (fromSlider) {
        timeInput.value = timeSlider.value;
      } else {
        timeSlider.value = timeInput.value;
      }
      calculateEstimate();
    }

    weightSlider.addEventListener('input', () => syncWeight(true));
    weightInput.addEventListener('input', () => syncWeight(false));
    timeSlider.addEventListener('input', () => syncTime(true));
    timeInput.addEventListener('input', () => syncTime(false));

    materialSelect.addEventListener('change', calculateEstimate);
    if (optEngrave) optEngrave.addEventListener('change', calculateEstimate);
    if (optDualColor) optDualColor.addEventListener('change', calculateEstimate);
    if (optRush) optRush.addEventListener('change', calculateEstimate);

    function calculateEstimate() {
      const weight = Math.max(5, parseFloat(weightInput.value) || 5);
      const hours = Math.max(0.5, parseFloat(timeInput.value) || 1);
      const materialKey = materialSelect.value || 'PETG';
      const matConfig = RATES.materials[materialKey] || RATES.materials.PETG;

      // Calculations
      const filamentCost = weight * matConfig.ratePerGram;
      const machineCost = hours * RATES.machinePerHour;
      let addonCost = 0;
      let addonList = [];

      if (optEngrave && optEngrave.checked) {
        addonCost += 5000;
        addonList.push("Custom Grafir Teks/NIM (+Rp 5.000)");
      }
      if (optDualColor && optDualColor.checked) {
        addonCost += 15000;
        addonList.push("Multi-Color / AMS (+Rp 15.000)");
      }

      let subtotal = RATES.baseSetupFee + filamentCost + machineCost + addonCost;

      // Volume discount
      let discount = 0;
      if (weight >= 250) {
        discount = subtotal * 0.10; // 10% diskon order besar
      } else if (weight >= 100) {
        discount = subtotal * 0.05; // 5% diskon
      }

      let total = subtotal - discount;
      if (optRush && optRush.checked) {
        total = total * 1.30;
        addonList.push("Layanan Kilat / Prioritas (+30%)");
      }

      // Rounding to nearest Rp 1.000
      total = Math.ceil(total / 1000) * 1000;

      // Update UI elements
      const costFilamentEl = document.getElementById('calc-cost-filament');
      const costMachineEl = document.getElementById('calc-cost-machine');
      const costSetupEl = document.getElementById('calc-cost-setup');
      const costTotalEl = document.getElementById('calc-total-price');
      const discountRow = document.getElementById('calc-discount-row');
      const discountVal = document.getElementById('calc-discount-val');

      if (costFilamentEl) costFilamentEl.textContent = `Rp ${filamentCost.toLocaleString('id-ID')}`;
      if (costMachineEl) costMachineEl.textContent = `Rp ${Math.round(machineCost).toLocaleString('id-ID')}`;
      if (costSetupEl) costSetupEl.textContent = `Rp ${(RATES.baseSetupFee + addonCost).toLocaleString('id-ID')}`;
      if (costTotalEl) costTotalEl.textContent = `Rp ${total.toLocaleString('id-ID')}`;

      if (discountRow && discountVal) {
        if (discount > 0) {
          discountRow.style.display = 'flex';
          discountVal.textContent = `-Rp ${Math.round(discount).toLocaleString('id-ID')}`;
        } else {
          discountRow.style.display = 'none';
        }
      }

      // Update WhatsApp Order Button
      if (orderBtn) {
        orderBtn.onclick = function() {
          const addonsText = addonList.length > 0 ? `\n• Opsi Tambahan: ${addonList.join(', ')}` : '';
          const message = `Halo Dent3D Studio, saya ingin konsultasi cetak 3D dengan estimasi kalkulator web:\n\n` +
            `📊 *Detail Estimasi Cetak:*\n` +
            `• Bahan: ${matConfig.name}\n` +
            `• Perkiraan Berat: ${weight} gram\n` +
            `• Estimasi Waktu Cetak: ${hours} jam${addonsText}\n` +
            `• *Total Estimasi Biaya:* Rp ${total.toLocaleString('id-ID')}\n\n` +
            `Saya punya file 3D / ingin konsultasi file desain. Mohon info ketersediaan slot cetak ya kak. Terima kasih!`;

          const phone = (typeof WHATSAPP_CONFIG !== 'undefined' && WHATSAPP_CONFIG.phoneNumber) ? WHATSAPP_CONFIG.phoneNumber : '6281234567890';
          window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
        };
      }
    }

    // Initial calculation
    calculateEstimate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCalculator);
  } else {
    initCalculator();
  }
})();
