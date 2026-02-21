// Load company USDT addresses from config
let COMPANY_USDT_ADDRESSES = [];

// Function to load company addresses from config.json
async function loadCompanyAddresses() {
    try {
        const response = await fetch('config.json');
        const config = await response.json();
        
        // Flatten the addresses from all networks into a single array
        COMPANY_USDT_ADDRESSES = [];
        config.companyAddresses.forEach(network => {
            COMPANY_USDT_ADDRESSES.push(...network.addresses);
        });
    } catch (error) {
        console.error('Error loading company addresses:', error);
        // Fallback to empty array
        COMPANY_USDT_ADDRESSES = [];
    }
}

// Load addresses when script loads
loadCompanyAddresses();

// Function to validate USDT address format
function isValidUSDTAddress(address) {
    // Check for TRC20 (TRON) addresses - usually start with T and are 34 characters
    if (/^T[A-Za-z1-9]{33}$/.test(address)) {
        return { valid: true, network: 'TRC20 (TRON)' };
    }
    
    // Check for ERC20 (Ethereum) addresses - usually start with 0x and are 42 characters
    if (/^0x[a-fA-F0-9]{40}$/.test(address)) {
        return { valid: true, network: 'ERC20 (Ethereum)' };
    }
    
    // Check for BEP20 (Binance Smart Chain) addresses - similar to Ethereum format
    if (/^0x[a-fA-F0-9]{40}$/.test(address)) {
        return { valid: true, network: 'BEP20 (Binance Smart Chain)' };
    }
    
    // Check for Bitcoin addresses (could be used for Omni Layer USDT)
    if (/^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/.test(address)) {
        return { valid: true, network: 'Bitcoin (Omni Layer)' };
    }
    
    // Check for Bech32 Bitcoin addresses (could be used for Omni Layer USDT)
    if (/^bc1[qzp][a-z0-9]{3,80}$/.test(address)) {
        return { valid: true, network: 'Bitcoin (SegWit)' };
    }
    
    // Check for Litecoin addresses
    if (/^[LM3][a-km-zA-HJ-NP-Z1-9]{26,33}$/.test(address)) {
        return { valid: true, network: 'Litecoin' };
    }
    
    return { valid: false, network: null };
}

// Function to check if address belongs to company
async function checkAddressOwnership(userAddress) {
    // Wait a moment to ensure addresses are loaded
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Normalize the address for comparison (remove extra spaces and convert to lowercase)
    const normalizedAddress = userAddress.trim().toLowerCase();
    
    // Check if the address is valid format first
    const validation = isValidUSDTAddress(normalizedAddress);
    if (!validation.valid) {
        return {
            isValidFormat: false,
            isCompanyAddress: false,
            message: 'Invalid USDT address format. Please enter a valid USDT address.',
            network: null
        };
    }
    
    // Convert company addresses to lowercase for comparison
    const normalizedCompanyAddresses = COMPANY_USDT_ADDRESSES.map(addr => addr.toLowerCase());
    
    // Check if the address matches any of the company addresses
    const isCompanyAddress = normalizedCompanyAddresses.includes(normalizedAddress);
    
    if (isCompanyAddress) {
        return {
            isValidFormat: true,
            isCompanyAddress: true,
            message: 'This USDT address belongs to our company. Transaction is secure.',
            network: validation.network
        };
    } else {
        return {
            isValidFormat: true,
            isCompanyAddress: false,
            message: 'This USDT address does NOT belong to our company. Please verify before proceeding.',
            network: validation.network
        };
    }
}

// Function to display result
function displayResult(result) {
    const resultDiv = document.getElementById('result');
    const resultIcon = document.getElementById('resultIcon');
    const resultTitle = document.getElementById('resultTitle');
    const resultMessage = document.getElementById('resultMessage');
    
    if (result.isValidFormat && result.isCompanyAddress) {
        resultDiv.className = 'result success';
        resultIcon.textContent = '✅';
        resultTitle.textContent = 'Valid Company Address!';
        resultMessage.innerHTML = `${result.message}<br><small>Network: ${result.network}</small>`;
    } else if (result.isValidFormat && !result.isCompanyAddress) {
        resultDiv.className = 'result error';
        resultIcon.textContent = '⚠️';
        resultTitle.textContent = 'Not a Company Address!';
        resultMessage.innerHTML = `${result.message}<br><small>Network: ${result.network}</small>`;
    } else {
        resultDiv.className = 'result error';
        resultIcon.textContent = '❌';
        resultTitle.textContent = 'Invalid Address!';
        resultMessage.textContent = result.message;
    }
    
    resultDiv.classList.remove('hidden');
}

// Show loading message
function showLoading() {
    const resultDiv = document.getElementById('result');
    const resultIcon = document.getElementById('resultIcon');
    const resultTitle = document.getElementById('resultTitle');
    const resultMessage = document.getElementById('resultMessage');
    
    resultDiv.className = 'result';
    resultIcon.textContent = '⏳';
    resultTitle.textContent = 'Checking Address...';
    resultMessage.textContent = 'Please wait while we validate the address.';
    resultDiv.classList.remove('hidden');
}

// Form submission handler
document.getElementById('addressForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const userAddress = document.getElementById('userAddress').value.trim();
    
    if (!userAddress) {
        alert('Please enter a USDT address to validate.');
        return;
    }
    
    // Show loading state
    showLoading();
    
    const result = await checkAddressOwnership(userAddress);
    displayResult(result);
});

// Demo addresses for testing
function loadDemoAddresses() {
    const demoBtn = document.createElement('button');
    demoBtn.type = 'button';
    demoBtn.textContent = 'Load Demo Addresses';
    demoBtn.style.marginTop = '10px';
    demoBtn.addEventListener('click', function() {
        const demoAddresses = [
            'TRC20_your_company_address_1',
            'TRC20_some_other_address',
            '0x742d35Cc6634C0532925a3b8D4C9db4C4C4C4C4C',
            '0x742d35Cc6634C0532925a3b8D4C9db4C4C4C4C4D'
        ];
        const randomAddr = demoAddresses[Math.floor(Math.random() * demoAddresses.length)];
        document.getElementById('userAddress').value = randomAddr;
    });
    
    document.querySelector('.input-section').appendChild(demoBtn);
}

// Uncomment the next line if you want to show demo addresses button for testing
// loadDemoAddresses();