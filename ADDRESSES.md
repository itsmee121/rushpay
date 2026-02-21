# Adding Your Company USDT Addresses

To add your company's USDT addresses to the validator, follow these steps:

## Method 1: Update config.json (Recommended)

1. Open the `config.json` file in your text editor
2. Add your addresses to the appropriate network section:

```json
{
  "companyAddresses": [
    {
      "network": "TRC20",
      "addresses": [
        "TYourTronAddress1Here...",
        "TYourTronAddress2Here...",
        "TAnotherTronAddress..."
      ]
    },
    {
      "network": "ERC20", 
      "addresses": [
        "0xYourEthereumAddress1...",
        "0xYourEthereumAddress2...",
        "0xAnotherEthereumAddress..."
      ]
    },
    {
      "network": "BEP20",
      "addresses": [
        "0xYourBinanceAddress1...",
        "0xYourBinanceAddress2...",
        "0xAnotherBinanceAddress..."
      ]
    }
  ],
  "appName": "Company USDT Address Validator",
  "version": "1.0.0"
}
```

## Method 2: Direct JavaScript Update (Alternative)

1. Open the `script.js` file in your text editor
2. Find the `COMPANY_USDT_ADDRESSES` array definition
3. Replace the placeholder addresses with your actual company addresses:

```javascript
let COMPANY_USDT_ADDRESSES = [
    // Add your TRC20 addresses here
    'TQrY8g3uai5k...your_actual_trc20_address...',
    'TPv2qe5qFd2...another_trc20_address...',
    
    // Add your ERC20 addresses here
    '0x742d35Cc6634C0532925a3b8D4C9db4C4C4C4C4C',
    '0xAnotherEthereumAddressHere...',
    
    // Add your BEP20 addresses here
    '0xBinanceSmartChainAddressHere...',
    '0xAnotherBinanceAddress...'
];
```

## Supported Address Formats

The validator supports USDT addresses on multiple networks:

- **TRC20 (Tron)**: Addresses starting with "T" (e.g., TQrY8g3uai5k...)
- **ERC20 (Ethereum)**: Addresses starting with "0x" (e.g., 0x742d35Cc66...)
- **BEP20 (Binance Smart Chain)**: Addresses starting with "0x" (e.g., 0x742d35Cc66...)
- **Bitcoin (Omni Layer)**: Traditional Bitcoin addresses (e.g., 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa)
- **Bitcoin (SegWit)**: Bech32 format (e.g., bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq)

## Security Best Practices

- Store your `config.json` file securely
- Regularly update your company addresses list
- Test the validator with known addresses before deploying
- Ensure the validator is only accessible to authorized personnel if needed
- Consider adding additional security measures like authentication if the validator is deployed publicly

## Testing Your Setup

1. Add a test address to your configuration
2. Open `index.html` in your browser
3. Enter the test address you added
4. Verify that it shows as a "Valid Company Address"
5. Enter a different address to confirm it shows as "Not a Company Address"