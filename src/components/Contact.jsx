import Input from './Input';
import Button from './Button';

function Contact() {

  return (
    <section className="contact">

      <h2>Contact Us</h2>

      <Input type="text" placeholder="Enter Name" />

      <Input type="email" placeholder="Enter Email" />

      <Input type="text" placeholder="Purpose of Contact" />

      <Button text="Submit" />

    </section>
  );
}

export default Contact;