export default function ({ farewellMessage, msgClass }) {
    return (
        <section className="message-section">
            <div className={msgClass}>
                {farewellMessage()}
            </div>
        </section>
    )
}