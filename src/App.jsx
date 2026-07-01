import Card from './components/Card.jsx'

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://img.icons8.com/?size=96&id=17949&format=png",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$75/hour",
    location: "Islamabad, Pakistan"
  },
  {
    brandLogo: "https://img.icons8.com/?size=96&id=22989&format=png",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "Product Manager",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hour",
    location: "Paris, France"
  },
  {
    brandLogo: "https://w7.pngwing.com/pngs/1012/770/png-transparent-amazon-logo-amazon-com-amazon-video-logo-company-brand-amazon-logo-miscellaneous-wish-text-thumbnail.png",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "UX Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Berlin, Germany"
  },
  {
    brandLogo: "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
    companyName: "Netflix",
    datePosted: "5 days ago",
    post: "Data Analyst",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$60/hour",
    location: "Rome, Italy"
  },
  {
    brandLogo: "https://img.icons8.com/?size=96&id=PvvcWRWxRKSR&format=png",
    companyName: "Meta",
    datePosted: "10 weeks ago",
    post: "Frontend Developer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$70/hour",
    location: "Madrid, Spain"
  },
  {
    brandLogo: "https://img.icons8.com/?size=100&id=30840&format=png",
    companyName: "Apple",
    datePosted: "4 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Canberra, Australia"
  },
  {
    brandLogo: "https://www.salesforce.com/news/wp-content/uploads/sites/3/2021/05/Salesforce-logo.jpg?w=500&h=281",
    companyName: "Salesforce",
    datePosted: "1 day ago",
    post: "Marketing Coordinator",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$35/hour",
    location: "Ottawa, Capital"
  },
  {
    brandLogo: "https://cdn-icons-png.flaticon.com/128/888/888835.png",
    companyName: "Adobe",
    datePosted: "2 weeks ago",
    post: "Creative Director",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hour",
    location: "Amsterdam, Netherlands"
  },
  {
    brandLogo: "https://cdn-icons-png.flaticon.com/128/174/174872.png",
    companyName: "Spotify",
    datePosted: "6 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hour",
    location: "Kyiv, Ukraine"
  },
  {
    brandLogo: "https://cdn-icons-png.flaticon.com/128/2111/2111320.png",
    companyName: "Airbnb",
    datePosted: "3 weeks ago",
    post: "Customer Success Manager",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Moscow, Russia"
  }
  ];

  return (
    <div className='parent'>
      {jobOpenings.map(function(elem, idx){
        return <div key={idx}><Card key={idx} company={elem.companyName} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay = {elem.pay} brandLogo = {elem.brandLogo} datePosted={elem.datePosted} location={elem.location} /></div>
      })}
    </div>
  )
}

export default App
