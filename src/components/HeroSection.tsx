
export const HeroSection = () => {
    return (
        <section className="herosection">
        <div style={{textAlign: "right"}}>
          <button>Sign In</button>
          <button>Sign up</button>
        </div>
        <div style={{textAlign: "center"}}>
          <h2>Food Delivery Company</h2>
          <h1>$0 DELIVERY FEE ON FIRST ORDER</h1>
          <form>
            <input type="text" placeholder="Enter Delivery Address" />
            <button>submit</button>
          </form>
        </div>
      </section>
    )
}




