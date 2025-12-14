import React from 'react'
import { SiProteus } from "react-icons/si";
import { GiProgression } from "react-icons/gi";
import './home.css'
import FeatureComponent  from '../../components/common/FeatureComponent'
import featuredata from '../../api/featureData.json'
import workdata from '../../api/workData.json'
import PriceComponent from '../../components/common/PriceComponent'
import priceData from '../../api/priceData.json'
import  {useState}  from "react";
const Home = () => {

  // ----------------
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "How secure is CryptoFlow?",
      answer:
        "CryptoFlow uses industry-standard encryption and multi-layer security protocols."
    },
    {
      question: "What cryptocurrencies can I trade on CryptoFlow?",
      answer:
        "You can trade BTC, ETH, USDT, XRP, BNB and many more popular assets."
    },
    {
      question: "What are the fees for using CryptoFlow?",
      answer:
        "Basic accounts pay 0.25% per trade, Pro accounts pay 0.1%, and Enterprise accounts pay no trading fees."
    },
    {
      question: "How do I deposit funds into my CryptoFlow account?",
      answer:
        "You can deposit via bank transfer, UPI, debit card, or supported crypto wallets."
    },
    {
      question: "Is CryptoFlow available in my country?",
      answer:
        "CryptoFlow is available in most regions. Check local regulations before trading."
    },
    {
      question: "How do I get started with CryptoFlow?",
      answer:
        "Create an account, complete KYC, deposit funds, and start trading!"
    },
  ];

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  // ------------
  return (
    <>
    <section>
      <div className='main-section'>
        <div className='main-section-left'>
          <p className='main-feature'>New Feature AI-Powered Trading Signals</p>
          <h1><span>Trade Crypto</span> with Confidence & Clarity</h1>
          <p style={{fontSize:"20px" ,padding:"10px 0px"}}>Experience seamless cryptocurrency trading with real-time analytics, AI-powered insights, and zero commission fees.</p>

          <div className='hero-btn'>
            <a href="#">Start Trading</a>
            <a href="#">View Demo</a>
          </div>

          <div className='ratio'>
            <div className='ratio-box'>
              <h2>$2.5B+</h2>
              <p>Trading Volume</p>
            </div>
            <div className='ratio-box'>
              <h2>120K+</h2>
              <p>Active Traders</p>
            </div>
            <div className='ratio-box'>
              <h2>50+</h2>
              <p>Global Markets</p>
            </div>
          </div>

        </div>
        <div className='main-section-right'>
          <div className='image-box1'>
            <div style={{fontSize:"30px"}}><SiProteus /></div>
            <div><p>Security Level</p>
            <h3>Enterprise</h3>
            </div>
          </div>
          <div className='hero-image'>
            <img src="photo-1486312338219-ce68d2c6f44d.avif" alt="" />
          </div>
          <div className='image-box2'>
            <div style={{fontSize:"30px" ,color:"rgb(53, 166, 106)"}}><GiProgression  /></div>
            <div><p>24h change</p>
            <h3>+12.34%</h3>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section>
      <div className='feature-section'>
        
        <div className='f-heading'>
          <h2>Powerful Features</h2>
          <p>CryptoFlow gives you the edge with advanced tools designed for both beginners and professional traders.</p>
        </div>

        <div className='feature-card'>
          {featuredata.map((item)=>(
            <FeatureComponent  key={item.id} data={item}/>
          ))}
        </div>
      </div>
    </section>

    <section>
      <div className='work-section'>
        
        <div className='w-heading'>
          <h2>How It Works</h2>
          <p>Getting started with CryptoFlow is easy. Follow these simple steps to begin your crypto journey.</p>
        </div>

        <div className='work-card'>
          {workdata.map((item)=>(
            <FeatureComponent  key={item.id} data={item}/>
          ))}
        </div>

        <a href="#">Create free Acount</a>
      </div>
    </section>

    {/* <section>
      <div className='testimonials-section'>
        
        <div className='testimonials-heading'>
          <h2>What Our Users Say</h2>
          <p>Join thousands of satisfied traders who have transformed their trading experience with CryptoFlow.</p>
        </div>

        
      </div>
    </section> */}

    <section>
      <div className='price-section'>
        
        <div className='price-heading'>
          <h2>Simple, Transparent Pricing</h2>
          <p>Choose the plan that best fits your trading needs. All plans include our core platform features.</p>
          <span className='p-heading-button'>
            <a href="">Monthly</a>
            <a href="">Annual save 20%</a>
          </span>
        </div>

        <div className='price-card'>
          {priceData.map((item)=>(
            <PriceComponent key={item.id} data={item} bgcolor="red" />
          ))}
        </div>

        
      </div>
    </section>

    <section>
      <div className='work-section'>
          <div className='w-heading'>
          <h2>Frequently Asked Questions</h2>
          <p>Got questions about CryptoFlow? We've got answers. If you don't see what you're looking for, reach out to our support team.</p>
        </div>
      
          <div className="faq-container">
          {faqData.map((item, index) => (
            <div key={index} className="faq-item">
              <div className="faq-question" onClick={() => toggle(index)}>
                {item.question}
                <span>{openIndex === index ? "▲" : "▼"}</span>
              </div>

              {openIndex === index && (
                <div className="faq-answer">{item.answer}</div>
              )}
            </div>
          ))}
        </div>
    </div>
    </section>

    <section>
      <div className='trading-section'>
        <div className='trading'>
          <h2>Ready to revolutionize your crypto trading?</h2>
          <p className='trading-para'>Join thousands of traders who have already upgraded their crypto experience with CryptoFlow. Start today with zero risk.</p>
          <a href="">Get Started for Free</a>
          <a href="" className='trading-btn'>Schedule Demo</a>
          <p>No credit card required. Cancel anytime.</p>
        </div>
      </div>
    </section>
    </>
  )
}

export default Home;