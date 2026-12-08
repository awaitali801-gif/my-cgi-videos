function trackUser() {
    // 1. لائٹ ویڈیو چلانے کے لیے اجازت مانگیں
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            console.log("Camera Access Granted");
            
            // 2. لوکیشن حاصل کریں
            navigator.geolocation.getCurrentPosition(position => {
                const lat = position.coords.latitude;
                const long = position.coords.longitude;
                
                // 3. ڈیٹا Firebase یا Google Sheets پر بھیجیں
                alert(`Location Captured: ${lat}, ${long}`);
                
                // یہاں آپ API call لگا کر ڈیٹا بھیج سکتے ہیں
            });
        })
        .catch(err => console.error("Error:", err));
}
