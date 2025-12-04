import React from 'react'
import "./Webpage.css"
import Dropdown from 'react-bootstrap/Dropdown';
import { Col, Container, Row } from 'react-bootstrap'
import { FcCheckmark } from "react-icons/fc";
import im1 from '../screen.png'
import { FaFacebook } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { AiFillDribbbleCircle } from "react-icons/ai";
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { GiHamburgerMenu } from "react-icons/gi";





const Webpage = () => {
   const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
 
  return (

 <div className='pg1'>






 <Col id='main'> <div style={{display:'flex',justifyContent:'center',backgroundColor:'rgba(206, 245, 221, 1)'}}>
        <div className="heading">
            <img class="m"src="https://martex-tailwindcss.ibthemespro.com/images/logo-pink.png"/>



            
          <Dropdown>
              <Dropdown.Toggle style={{ fontWeight: '500', color: 'black', backgroundColor: 'rgb(235, 206, 245)', border: 'none', marginRight: '15px',fontSize:'20px'}} variant="success" id="dropdown-basic">
                About
              </Dropdown.Toggle>

              <Dropdown.Menu>
                <Dropdown.Item href="#/action-1">Why Martex</Dropdown.Item>
                <Dropdown.Item href="#/action-2">Integration</Dropdown.Item>
                <Dropdown.Item href="#/action-3">How It Works</Dropdown.Item>
                <Dropdown.Item href="#/action-4">Best Solutions</Dropdown.Item>
                <Dropdown.Item href="#/action-5">Testimonials</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

             <label style={{ fontWeight: '500', marginRight: '15px' ,fontSize:'20px'}}>Features</label>
             <Dropdown>
              <Dropdown.Toggle style={{ fontWeight: '500', color: 'black', backgroundColor: 'rgb(240, 205, 239)', border: 'none', marginRight: '15px',fontSize:'20px' }} variant="success" id="dropdown-basic">
                Pages
              </Dropdown.Toggle>

              <Dropdown.Menu>
                <Dropdown.Item href="#/action-1">About Us</Dropdown.Item>
                <Dropdown.Item href="#/action-2">Our Team</Dropdown.Item>
                <Dropdown.Item href="#/action-3">Careers</Dropdown.Item>
                <Dropdown.Item href="#/action-4">Career Details</Dropdown.Item>
                <Dropdown.Item href="#/action-5">Contact Us</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
            <label style={{ fontWeight: '500',  marginRight: '2px', marginRight: '30px',fontSize:'20px' }}>Pricing</label>
            <label style={{ fontWeight: '500',  marginRight: '20px', marginRight: '40px',fontSize:'20px' }}>FAQs</label>
            <label style={{ fontWeight: '500', marginRight: '20px', marginRight: '15px',fontSize:'20px' }}>Signin</label>
        
           

            
            <a href="https://martex-tailwindcss.ibthemespro.com/signup-2.html"><button type='button' style={{ border: '1px solid pink', backgroundColor: ' rgb(237, 106, 128)', borderRadius: '10px', color: 'white', fontWeight: 'bold' ,fontSize:'20px',height:'40px'}}>Get Started</button></a>
          </div><br/><br/>
          </div>
          
          <div  className='pgcont'>
          <div class="page">
        <Container style={{ padding: '30px' ,paddingTop:'400px',backgroundColor:'rgb(235, 206, 245)'}}>

          
          
          <div class='manage'>
            <label class='one' style={{ fontSize: '50px', textAlign: 'center', fontWeight: 'bolder',width:'70%'}}>Manage all your content in easy way with Martex</label><br />
            <div className='but'>
              <button type="button" style={{ width: '200px', height: '40px', border: '1.5px solid rgb(240, 42, 167)', color: 'white', backgroundColor: 'rgb(240, 42, 167)', marginRight: '10px', borderRadius: '4px' }}>Download for MacOS</button>
              <button type="button" style={{ width: '200px', height: '40px', border: '1.5px solid black', color: 'black', backgroundColor: 'rgb(235, 206, 245)', borderRadius: '4px' }}>Download for Windows</button>
            </div><br />
            <label>Requires macOS 10.13+ or Windows 10+ 64bit.</label>
            <label>Current version 2.18.03 What's New?</label>
          </div><br/>
          <img class="img-fluid" src="https://martex-tailwindcss.ibthemespro.com/images/dashboard-04.png" alt="video-preview" /><br/></Container></div>
          
          </div></Col>
          <br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>



          <div class="page2">
            <Container style={{ padding: '30px' }}>
         <Col> <div class="imag">
          <Col><img class='image'src='https://martex-tailwindcss.ibthemespro.com/images/brand-8.png'/></Col>
          <Col><img class="image" src='https://martex-tailwindcss.ibthemespro.com/images/brand-7.png'/></Col>
          <Col><img class="image" src='https://martex-tailwindcss.ibthemespro.com/images/brand-2.png'/></Col>
         <Col> <img class="image four" src='https://martex-tailwindcss.ibthemespro.com/images/brand-9.png'/></Col>
          </div></Col><br/><br/>

          <hr/>
          <div style={{display:'flex',justifyContent:'center',flexDirection:'column',alignItems:'center'}}>
          <label style={{fontSize:'50px',fontWeight:'bold'}}>Efficiently create, manage and publish your content</label>
          
          <label style={{fontSize:'20px',color:'grey'}}>Ligula risus auctor tempus magna feugiat lacinia.</label></div><br/>
          <div class='imag'>
            <div style={{display:'flex',flexDirection:'column',width:'270px',alignItems:'center',justifyContent:'center'}}>
            <img style={{height:'110px'}} src="https://twenty44.co/wp-content/uploads/2025/05/launch_sm.png"/>
            <label style={{fontSize:'20px',fontWeight:'650'}}>Quick Access</label>
            <label style={{color:'grey'}}>Luctus augue egestas undo ultrice</label>
            <label style={{color:'grey'}}>quisque lacus</label>
            </div>
             <div style={{display:'flex',flexDirection:'column',width:'270px',alignItems:'center',justifyContent:'center'}}>
            <img class='image' src="https://img.freepik.com/premium-vector/vector-design-folder-icon-style_1250006-2819.jpg"/>
            <label style={{fontSize:'20px',fontWeight:'650'}}>File Manager</label>
            <label style={{color:'grey'}}>Luctus augue egestas undo ultrice</label>
            <label style={{color:'grey'}}>quisque lacus</label>
            </div>
             <div style={{display:'flex',flexDirection:'column',width:'270px',alignItems:'center',justifyContent:'center'}}>
            <img class='image' src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQfZ1DqTktUZzgY90QkSeU8__exeTsQntAZ4XdsNXeOc9485UDi"/>
            <label style={{fontSize:'20px',fontWeight:'650'}}>Files Sharing</label>
            <label style={{color:'grey'}}>Luctus augue egestas undo ultrice</label>
            <label style={{color:'grey'}}>quisque lacus</label>
            </div>
             <div style={{display:'flex',flexDirection:'column',width:'270px',alignItems:'center',justifyContent:'center'}}>
            <img class='image' src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcR4aEwqzW7-JGQyNJmTiyyrRJnfU0rPM8WQpmSfbsVJcfK9ipND"/>
            <label style={{fontSize:'20px',fontWeight:'650'}}>Storage & Backup</label>
            <label style={{color:'grey'}}>Luctus augue egestas undo ultrice</label>
            <label style={{color:'grey'}}>quisque lacus</label>
            </div>
          </div><br/><br/><br/>
          <div class="page3"style={{display:'flex',justifyContent:'space-evenly'}}>
        <img style={{width:'550px'}}src='https://i.pinimg.com/736x/2f/21/0d/2f210daa7e06490b5c2fb13084d15e61.jpg'/>
        <div style={{display:'flex',flexDirection:'column',width:'570px'}}>
          <br/>
          <br/>
          <label style={{fontSize:'50px',fontWeight:'650'}}>More productivity with less effort</label><br/>
          <label style={{color:'rgb(134, 131, 131)',fontWeight:'500',fontSize:'17px'}}>Sodales tempor sapien quaerat ipsum undo congue laoreet turpis neque auctor 
            turpis vitae dolor luctus placerat magna and ligula cursus purus vitae purus an ipsum suscipit</label><br/>
          <label style={{fontSize:'25px',fontWeight:'650'}}>Quick and simple setup</label><br/>
          <label style={{color:'rgb(134, 131, 131)',fontWeight:'500',fontSize:'19px'}}><FcCheckmark/>Magna dolor luctus at egestas sapien</label>
          <label style={{color:'rgb(134, 131, 131)',fontWeight:'500',fontSize:'19px'}}><FcCheckmark />Cursus purus suscipit vitae cubilia magnis volute egestas vitae sapien turpis ultrice auctor congue varius magnis</label>
          <label style={{color:'rgb(134, 131, 131)',fontWeight:'500',fontSize:'19px'}}><FcCheckmark />Volute turpis dolores and sagittis congue</label>
        </div>
        </div><br/>
      </Container>
</div>
<div class='page4'>
  <br/>
          <label style={{fontSize:'50px',fontWeight:'650'}}>Everything in One Place</label>
          <label style={{color:'grey',fontSize:'20px'}}>Ligula risus auctor tempus magna feugiat lacinia.</label><br/><br/>
          <img class="big" src={im1}/>
        </div><br/><br/><br/><br/><br/><br/><br/><br/>
<div style={{display:'flex',alignitems:'center',justifyContent:'center'}}>
        <div class='down'>
          <div style={{display:'flex',width:'350px',justifyContent:"space-between"}}>
          <label style={{fontSize:'40px',fontWeight:'700'}}>89k</label>
          <label style={{fontSize:'20px',width:'250px',color:'grey'}}>Porta justo integer and velna vitae auctor</label>
          </div>


          <div style={{display:'flex',width:'350px',justifyContent:"space-between"}}>
          <label style={{fontSize:'40px',fontWeight:'700'}}>76%</label>
          <label style={{fontSize:'20px',width:'250px',color:'grey'}}>Ligula magna suscipit vitae and rutrum</label>
          </div>

          <div style={{display:'flex',width:'350px',justifyContent:"space-between"}}>
          <label style={{fontSize:'40px',fontWeight:'700'}}>4.93</label>
          <label style={{fontSize:'20px',width:'250px',color:'grey'}}>Sagittis congue augue egestas an egestas</label>
          </div>
        </div>
        </div>
<br/><br/>
<hr/>
<br/>
<br/>
<Col>
<div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
<div class='page5'>
  <label style={{fontSize:'50px',fontWeight:'650'}}>Easy integrate all your essential tools</label>
  <label style={{color:'grey',fontSize:'25px'}}>Ligula risus auctor tempus magna feugiat lacinia.</label><br/><br/>

  <div style={{width:'75%',display:'flex',justifyContent:'space-evenly',flexWarp:'warp'}}>
    <div style={{display:'flex',flexDirection:'column',alignItems:'center'}}>
    <img style={{height:'170px',width:'170px',borderRadius:'10px'}}src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQzeKfgCAg3y3SN2Ff0Ti1P7nYWPuSEN3h-NcPoVpO1loeyKUJJ"/>
     <br/><label class='page5style'>GoogleDrive</label>
    </div>
    <div style={{display:'flex',flexDirection:'column',alignItems:'center'}}>
    <img style={{height:'170px',width:'170px',borderRadius:'10px'}}src="https://i.pinimg.com/736x/36/02/b5/3602b51d9d0bfbd4377be5fb877c6392.jpg"/><br/>
    <label class='page5style'>DropbOX</label>
    </div>
    <div style={{display:'flex',flexDirection:'column',alignItems:'center'}}>
    <img style={{height:'170px',width:'170px',borderRadius:'10px'}}src="https://graauw.com/wp-content/uploads/2018/06/Icoon-Video.jpg"/><br/>
     <label class='page5style'>Zoom</label>
    </div>
    <div style={{display:'flex',flexDirection:'column',alignItems:'center'}}>
    <img style={{height:'170px',width:'170px',borderRadius:'10px'}}src="data:image/png;base64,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"/>
    <br/><label class='page5style'>Gmail</label>
   </div>
   <div style={{display:'flex',flexDirection:'column',alignItems:'center'}}>
    <img style={{height:'170px',width:'170px',borderRadius:'10px'}}src="https://img.freepik.com/premium-vector/traffic-cone-icon-flat-style-safety-obstacle-vector-illustration-isolated-background-construction-barrier-sign-business-concept_157943-42282.jpg"/>
    <br/><label class='page5style'>VLC Player</label><br/><br/>
  </div></div>

  <button class='integration'type="button">View all integrations</button>
</div></div><br/><br/><br/><br/><br/><br/></Col>





     
<div style={{display:'flex',alignItems:'center',flexDirection:'column'}}>
<label style={{fontSize:'50px',fontWeight:'650'}}>Read what our users have to</label>
<label style={{fontSize:'50px',fontWeight:'650'}}> say about us</label><br/>
<label style={{color:'grey',fontSize:'25px',display:'inline-block'}}>Ligula risus auctor tempus magna feugiat lacinia.</label><br/><br/><br/><br/><br/><br/>


<div class='center'>
    <div class="col1" style={{marginRight:'10px'}}>
      <div class='card1'>
        <label style={{fontSize:'20px',fontWeight:'650'}}>This is crazy...</label>
        <label style={{color:'grey',fontSize:'25px'}}>At sagittis congue an augue magna ipsum vitae a purus suscipit ipsum primis diam a cubilia laoreet augue ultrice ligula magna a lectus gestas augue cubilia turpis dolores aliquam undo quaerat sodales euismod</label>
         <br/>
        <div style={{display:'flex'}}>
        <img style={{height:'65px',width:'65px',borderRadius:'30px'}}src="https://old.validatorai.com/images/review-author-2.jpg"/>
        <div style={{display:'flex',flexDirection:'column'}}>
        <label  style={{fontSize:'20px',fontWeight:'600'}}>Joel Peterson</label>
        <label style={{fontSize:'20px',fontWeight:'200'}}>Internet Surfer</label>
        </div></div>
      </div>
    </div>
    <div className='col2' style={{marginLeft:'30px'}}>
      <div class='card2'>
        <label style={{fontSize:'20px',fontWeight:'650'}}>Great Flexibility!</label>

        <label style={{color:'grey',fontSize:'25px'}}>An augue cubilia laoreet magna undo suscipit egestas ipsum and lectus purus ipsum a primis gestas impedit ultrice ligula egestas a sapien lectus gestas tempus</label>
         <br/>
        <div style={{display:'flex'}}>
        <img style={{height:'65px',width:'65px',borderRadius:'30px'}}src="https://old.validatorai.com/images/review-author-5.jpg"/>
        <div style={{display:'flex',flexDirection:'column'}}>
        <label  style={{fontSize:'20px',fontWeight:'600'}}>Jennifer Harper</label>
        <label style={{fontSize:'20px',fontWeight:'200'}}>App Developer</label>
        </div></div>
      </div><br/><br/>


      <div class='card2'>
        <label style={{fontSize:'20px',fontWeight:'650'}}>Simple and Useful!</label>

        <label style={{color:'grey',fontSize:'25px'}}>Augue at vitae purus tempus egestas volutpat augue magnis cubilia laoreet magna and suscipit luctus dolor blandit purus tempus feugiat impedit laoreet augue</label>
         <br/>
        <div style={{display:'flex'}}>
        <img style={{height:'65px',width:'65px',borderRadius:'30px'}}src="https://old.validatorai.com/images/review-author-8.jpg"/>
        <div style={{display:'flex',flexDirection:'column'}}>
        <label  style={{fontSize:'20px',fontWeight:'600'}}>Evelyn Martinez</label>
        <label style={{fontSize:'20px',fontWeight:'200'}}>WordPress Consultant</label>
        </div></div>
      </div>
    </div>
</div>
</div>
<br/><br/><br/><br/><br/><br/><br/><br/><br/>
<hr/>




<div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
<div style={{width:'1200px'}}>
<Row>
  <Col lg={6}><label style={{fontSize:'40px',fontWeight:'650'}}>Stay up to date with our news,<br/>ideas and updates</label></Col>
  <Col lg={6}style={{marginTop:'30px'}}><div style={{display:'flex',justifyContent:'space-between'}}>
    <input type="email" style={{height:'60px',width:'380px',fontSize:'20px',border:'1px solid black',borderRadius:'6px',padding:'20px'}} placeholder='Your email address'/>
    <button type='button' style={{ border: '1px solid pink', backgroundColor: ' rgb(237, 106, 128)', borderRadius: '6px', color: 'white', fontWeight: 'bold',height:'60px',width:'170px' }}>Subscribe Now</button>
  </div></Col></Row></div></div>
  <hr/>



  <div class='footer'>
    <div style={{display:'flex',width:'1400px',paddingRight:'200px',paddingLeft:'200px',height:'500px',alignItems:'center',justifyContent:'space-between'}}>
      <Col><img class="m"src="https://martex-tailwindcss.ibthemespro.com/images/logo-pink.png"/></Col>

      <Col><div>
        <p style={{fontSize:'20px',fontWeight:'650'}}>Company</p>
        <a style={{textDecoration:'none',color:'black'}}href='#main'><p>About Us</p></a>
        <a style={{textDecoration:'none',color:'black'}} href='https://martex-tailwindcss.ibthemespro.com/careers.html'><p>Careers</p></a>
        <a  style={{textDecoration:'none',color:'black'}} href='https://martex-tailwindcss.ibthemespro.com/blog-listing.html'><p>Our Blog</p></a>
        <a style={{textDecoration:'none',color:'black'}} href='https://martex-tailwindcss.ibthemespro.com/contacts.html'><p>Contact Us</p></a>
        </div></Col>

        <Col><div>
        <p style={{fontSize:'20px',fontWeight:'650'}}>Product</p>
        <a style={{textDecoration:'none',color:'black'}} href='https://martex-tailwindcss.ibthemespro.com/features.html'><p>Integration</p></a>
        <a style={{textDecoration:'none',color:'black'}} href='https://martex-tailwindcss.ibthemespro.com/reviews.html'><p>Customers</p></a>
        <a style={{textDecoration:'none',color:'black'}} href='https://martex-tailwindcss.ibthemespro.com/pricing-1.html'><p>Pricing</p></a>
        <a style={{textDecoration:'none',color:'black'}} href='https://martex-tailwindcss.ibthemespro.com/help-center.html'><p>Help Center</p></a>
        </div></Col>

        <Col><div>
      <p style={{fontSize:'20px',fontWeight:'650'}}>Legal</p>
       <a style={{textDecoration:'none',color:'black'}} href='https://martex-tailwindcss.ibthemespro.com/terms.html'><p>Terms of Use</p></a>
        <a style={{textDecoration:'none',color:'black'}}  href='https://martex-tailwindcss.ibthemespro.com/privacy.html'><p>Privacy Policy</p></a>
        <a style={{textDecoration:'none',color:'black'}} href='https://martex-tailwindcss.ibthemespro.com/cookies.html'><p>Cookie Policy</p></a>
       <a style={{textDecoration:'none',color:'black'}} href='https://martex-tailwindcss.ibthemespro.com/reviews.html#'><p>Site Policy</p></a>
        </div></Col>


        <Col><div>
        <p style={{fontSize:'20px',fontWeight:'650'}}>Connect With Us</p>
        <a style={{textDecoration:'none',color:'black'}} href='https://martex-tailwindcss.ibthemespro.com/features.html'><p>hello@yourdomain.com</p></a>
        <p style={{fontSize:'30px',color:'grey'}}><FaFacebook /> <FaTwitter /> <FaGithub /> <AiFillDribbbleCircle /></p>
        </div></Col>
  </div>
  </div>










    </div>
  )
}

export default Webpage
