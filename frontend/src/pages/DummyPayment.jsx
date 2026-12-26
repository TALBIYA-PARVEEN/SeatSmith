import { useState } from "react";

function DummyPayment() {

    const [amount, setAmount] = useState("");
    const [payment, setPayment] = useState(null);

    async function handlePayment(status) {

        const response = await fetch(
            `http://localhost:8080/api/payments/${status}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    amount: amount
                })
            }
        );

        const data = await response.json();

        setPayment(data);
    }

    return (
        <div>
            <h1>SeatSmith Dummy Payment Gateway</h1>

            <h3>Enter Payment Amount</h3>

            <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
            />

            <br /><br />

            <button onClick={() => handlePayment("success")}>
                Pay Successfully
            </button>

            <br /><br />

            <button onClick={() => handlePayment("failure")}>
                Simulate Payment Failure
            </button>

            {payment && (
                <div>
                    <h2>Payment Result</h2>

                    <p>Payment ID: {payment.paymentId}</p>

                    <p>Amount: ₹{payment.amount}</p>

                    <p>Status: {payment.paymentStatus}</p>

                    <p>Transaction Reference: {payment.transactionReference}</p>

                    <p>Payment Time: {payment.paymentTime}</p>
                </div>
            )}
        </div>
    );
}

export default DummyPayment;