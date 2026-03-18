import React from "react";
import { assets } from "../assets/assets";

function Footer() {
  return (
    <div className="md:mx-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-20 mt-40 text-sm">
        {/*Left*/}
        <div>
          <img className="mb-5 w-40" src={assets.logo} alt="" />
          <p className="w-full md:w-2/3 text-gray-600 leading-6">
            To be an African Jesuit Centre of academic excellence, making a quality contribution to integral human 
            formation through the development of women and men of intellectual competence, compassion, conscience 
            and commitment in the service of justice and love based on research and innovation.
          </p>
        </div>
        {/*Middle*/}
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="felx flex-col gap-2 text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        {/*Right*/}
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="felx flex-col gap-2 text-gray-600">
            <li>+263 242 745411, 745903</li>
            <li>info@aju.ac.zw</li>
          </ul>
        </div>
      </div>
      <div>
        <hr />
      </div>
    </div>
  );
}