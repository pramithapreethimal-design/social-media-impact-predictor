function predict() {

    const inputData = {
        tiktok: parseFloat(document.getElementById("tiktok").value),
        instagram: parseFloat(document.getElementById("instagram").value),
        whatsapp: parseFloat(document.getElementById("whatsapp").value),
        youtube: parseFloat(document.getElementById("youtube").value),
        sleep: parseFloat(document.getElementById("sleep").value),
        age: parseFloat(document.getElementById("age").value),
        gender: parseInt(document.getElementById("gender").value)
    };

    document.getElementById("result").innerHTML =
        `<div class="text-center">Predicting...</div>`;

    fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(inputData)
    })
    .then(res => res.json())
    .then(data => {

        const scores = data.prediction; // ✔ CLEAN OUTPUT

        console.log("Prediction:", scores);

        const levels = {
            1: "Very Low",
            2: "Low",
            3: "Moderate",
            4: "High",
            5: "Extreme"
        };

        const output = `
        <hr>
        <h3 class="text-center">📊 Results</h3>

        <div class="row g-3 mt-3">

            <div class="col-md-6">
                <div class="card p-3 text-center">
                    <h6>📱 Addiction (Q1)</h6>
                    <h4>${levels[scores[0]]}</h4>
                </div>
            </div>

            <div class="col-md-6">
                <div class="card p-3 text-center">
                    <h6>📚 Academic Impact (Q2)</h6>
                    <h4>${levels[scores[1]]}</h4>
                </div>
            </div>

            <div class="col-md-6">
                <div class="card p-3 text-center">
                    <h6>😴 Sleep Impact (Q3)</h6>
                    <h4>${levels[scores[2]]}</h4>
                </div>
            </div>

            <div class="col-md-6">
                <div class="card p-3 text-center">
                    <h6>⚡ Focus (Q4)</h6>
                    <h4>${levels[scores[3]]}</h4>
                </div>
            </div>

            <div class="col-md-6">
                <div class="card p-3 text-center">
                    <h6>🧠 Stress (Q5)</h6>
                    <h4>${levels[scores[4]]}</h4>
                </div>
            </div>

            <div class="col-md-6">
                <div class="card p-3 text-center">
                    <h6>🌐 Dependence (Q6)</h6>
                    <h4>${levels[scores[5]]}</h4>
                </div>
            </div>

        </div>
        `;

        document.getElementById("result").innerHTML = output;

    })
    .catch(err => {
        console.log(err);
        document.getElementById("result").innerHTML =
            `<div class="alert alert-danger">Server Error</div>`;
    });
}