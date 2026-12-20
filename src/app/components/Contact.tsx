import { BiSolidPhoneCall } from "react-icons/bi";
import { BiLogoGmail } from "react-icons/bi";
import { BiLogoGithub } from "react-icons/bi";
import { BiLogoLinkedin } from "react-icons/bi";
import { BiLogoYoutube } from "react-icons/bi";
import { BiLogoInstagram } from "react-icons/bi";
import { BiLogoFacebook } from "react-icons/bi";
import { BiLogoTwitter } from "react-icons/bi";
import { BiLogoTiktok } from "react-icons/bi";


export default function Contact(){
    return(
        <div id="contact" className="grid md:grid-cols-2 grid-cols-1 gap-20 mt-12 mb-20 my-auto">
            <div className="flex flex-col bg-amber-100 border-none p-10 box-border rounded-2xl">
                <h3 className="text-left text-3xl font-medium mb-4">Restons en contact</h3>
                <p className="mb-8 text-xl">
                    N'hésitez pas à me contacter pour discuter de projets, 
                    d'opportunités ou simplement pour échanger sur le 
                    développement web, design web et développement d'applications.
                </p>

                <div className="flex flex-col gap-6 mb-10">
                    <a 
                        href="tel:+3375604221" 
                        className=
                            // {background-color: #edf5f0;border: 1px solid #e5e7eb;border-radius: 12px;transition: border-color 0.2s ease, background-color 0.2s ease;}
                            "px-3 py-4 inline-flex items-center gap-5 no-underline text-black font-semibold text-lg transition-colors duration-200 ease-in rounded-xl hover:text-white hover:bg-[#007BFF]"
                    >
                        <span className="inline-flex">
                            <BiSolidPhoneCall className="w-8 h-8 inline-flex items-center justify-center shrink-0 rounded-xl" />
                            {/* <svg className="w-12 h-12 fill-none stroke-2 stroke-"></svg> */}
                        </span>
                        <span>07 53 60 42 21</span>
                    </a>
                    
                    <a 
                        href="mailto:aboudoubenali@gmail.com" 
                        className=
                            // {background-color: #edf5f0;border: 1px solid #e5e7eb;border-radius: 12px;transition: border-color 0.2s ease, background-color 0.2s ease;}
                            "px-3 py-4 inline-flex items-center gap-5 no-underline text-black font-semibold text-lg transition-colors duration-200 ease-in rounded-xl hover:text-white hover:bg-[#007BFF]"
                    >
                        <span className="inline-flex">
                            <BiLogoGmail className="w-8 h-8 inline-flex items-center justify-center shrink-0 rounded-xl" />
                            {/* <svg className="w-12 h-12 fill-none stroke-2 stroke-"></svg> */}
                        </span>
                        <span>aboudoubenali@gmail.com</span>
                    </a>

                    <a 
                        href="https://www.linkedin.com/in/ben-ali-aboudou/" 
                        className=
                            // {background-color: #edf5f0;border: 1px solid #e5e7eb;border-radius: 12px;transition: border-color 0.2s ease, background-color 0.2s ease;}
                            "px-3 py-4 inline-flex items-center gap-5 no-underline text-black font-semibold text-lg transition-colors duration-200 ease-in rounded-xl hover:text-white hover:bg-[#007BFF]"
                    >
                        <span className="inline-flex">
                            <BiLogoLinkedin className="w-8 h-8 inline-flex items-center justify-center shrink-0 rounded-xl" />
                            {/* <svg className="w-12 h-12 fill-none stroke-2 stroke-"></svg> */}
                        </span>
                        <span>Ben-Ali ABOUDOU</span>
                    </a>
                    
                    <a 
                        href="https://www.linkedin.com/in/ben-ali-aboudou/" 
                        className=
                            // {background-color: #edf5f0;border: 1px solid #e5e7eb;border-radius: 12px;transition: border-color 0.2s ease, background-color 0.2s ease;}
                            "px-3 py-4 inline-flex items-center gap-5 no-underline text-black font-semibold text-lg transition-colors duration-200 ease-in rounded-xl hover:text-white hover:bg-[#007BFF]"
                    >
                        <span className="inline-flex">
                            <BiLogoGithub className="w-8 h-8 inline-flex items-center justify-center shrink-0 rounded-xl" />
                            {/* <svg className="w-12 h-12 fill-none stroke-2 stroke-"></svg> */}
                        </span>
                        <span>Ben-TECHPlayer</span>
                    </a>
                </div>

                <div className="flex gap-3 justify-between mt-auto">
                    <a href="http://www.youtube.com/@Ben_CR7/" className="inline-flex items-center justify-center w-11 h-11 border-2 border-[#007BFF] rounded-xl transition duration-200 ease-in hover:text-white hover:bg-[#007BFF]">
                        <BiLogoYoutube className="w-8 h-8 inline-flex items-center justify-center shrink-0 rounded-xl"/>
                    </a>
                    <a href="http://www.instagram.com/ben_vivatech26/" className="inline-flex items-center justify-center w-11 h-11 border-2 border-[#007BFF] rounded-xl transition duration-200 ease-in hover:text-white hover:bg-[#007BFF]">
                        <BiLogoInstagram className="w-8 h-8 inline-flex items-center justify-center shrink-0 rounded-xl"/>
                    </a>
                    <a href="http://www.facebook.com/@ben.gamings.tc/" className="inline-flex items-center justify-center w-11 h-11 border-2 border-[#007BFF] rounded-xl transition duration-200 ease-in hover:text-white hover:bg-[#007BFF]">
                        <BiLogoFacebook className="w-8 h-8 inline-flex items-center justify-center shrink-0 rounded-xl"/>
                    </a>
                    <a href="http://www.x.com/@Ben93_TC/" className="inline-flex items-center justify-center w-11 h-11 border-2 border-[#007BFF] rounded-xl transition duration-200 ease-in hover:text-white hover:bg-[#007BFF]">
                        <BiLogoTwitter className="w-8 h-8 inline-flex items-center justify-center shrink-0 rounded-xl"/>
                    </a>
                    <a href="http://www.tiktok.com/@bengaming.tc/" className="inline-flex items-center justify-center w-11 h-11 border-2 border-[#007BFF] rounded-xl transition duration-200 ease-in hover:text-white hover:bg-[#007BFF]">
                        <BiLogoTiktok className="w-8 h-8 inline-flex items-center justify-center shrink-0 rounded-xl"/>
                    </a>
                </div>
                {/* 
                    .liens-sociaux {
                        display: flex;
                        gap: 0.8rem;
                        margin-top: auto;
                    }

                    .social-badge {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        width: 44px;
                        height: 44px;
                        border: 1px solid #e5e7eb;
                        border-radius: 12px;
                        transition: border-color 0.2s ease, background-color 0.2s ease;
                        background-color: #edf5f0;
                    }

                    .social-badge:hover {
                        border-color: #3b6d56;
                        background-color: #f9fafb;
                    }

                    .social-badge img {
                        width: 20px;
                        height: 20px;
                    }
                    <div class="liens-sociaux">
                        <!-- <a href="https://www.linkedin.com/in/ben-ali-aboudou/" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="LinkedIn">
                            <img src="./images/linkedin.png" alt="LinkedIn">
                        </a>
                        <a href="https://github.com/Ben-TECHPlayer/" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="GitHub">
                            <img src="./images/github.png" alt="GitHub">
                        </a> -->
                        <a href="https://www.youtube.com/@Ben_CR7/" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="YouTube">
                            <img src="./images/youtube.png" alt="YouTube">
                        </a>
                        <a href="https://instagram.com/ben_vivatech26/" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="Instagram">
                            <img src="./images/instagram.png" alt="Instagram">
                        </a>
                        <a href="https://www.facebook.com/@ben.gamings.tc/" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="Facebook">
                            <img src="./images/facebook.png" alt="Facebook">
                        </a>
                        <a href="https://x.com/Ben93_TC/" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="Twitter">
                            <img src="./images/twitter.png" alt="Twitter">
                        </a>
                    </div>
                */}
            </div>

            <div className="flex flex-col bg-amber-100 border-none p-10 box-border rounded-2xl">
                <form action="https://api.web3forms.com/submit" method="post">
                    <fieldset className="border-none text-3xl mb-5 font-medium text-center">Me contacter</fieldset>

                    <input type="hidden" name="access_key" value="a38e143d-7397-4d7b-8638-f1ff4ea7f401" />
                    <input type="hidden" name="from_name" value="Portfolio Ben-Ali" />
                    <input type="hidden" name="redirect" value="https://api.web3forms.com/submit/success" />

                    <input type="text" name="last-name" id="nom" placeholder="Votre nom" required className="block bg-white w-auto min-w-full max-w-full p-2.5 mb-5 border-2 box-border border-blue-600 rounded-b-md" />
                    <input type="text" name="first-name" id="prenom" placeholder="Votre prénom" className="block bg-white w-auto min-w-full max-w-full p-2.5 mb-5 border-2 box-border border-blue-600 rounded-b-md" required />
                    <input type="email" name="email" id="mail" placeholder="Votre adresse-mail" className="block bg-white w-auto min-w-full max-w-full p-2.5 mb-5 border-2 box-border border-blue-600 rounded-b-md" required />
                    <input type="tel" name="number-phone" id="numero-telephone" placeholder="Votre numéro de téléphone" className="block bg-white w-auto min-w-full max-w-full p-2.5 mb-5 border-2 box-border border-blue-600 rounded-b-md" required />
                    <textarea name="avis" id="message" rows={6} placeholder="Votre message" className="block bg-white w-auto min-w-full max-w-full p-2.5 mb-5 border-2 box-border border-blue-600 rounded-b-md"></textarea>

                    <input className="bg-white w-auto min-w-full max-w-full p-2.5 mb-5 text-blue-600 text-center cursor-pointer border border-blue-600 hover:bg-blue-600 hover:text-white hover:transition hover:duration-150 hover:ease-in" type="submit" id="envoyer" name="validation" value="Envoyer le message" />
                </form>
            </div>
        </div>
        // <div className="grid grid-cols-2 gap-10 mt-12 mb-20 my-auto">
            // <div className="coordonnees-formulaire">
            //     <h3>Restons en contact</h3>
            //     <p class="description-contact">
            //         N'hésitez pas à me contacter pour discuter de projets, 
            //         d'opportunités ou simplement pour échanger sur le 
            //         développement web, design web et développement d'applications.
            //     </p>

            //     <div class="liste-coordonnees">
            //         <a href="tel:+33753604221" class="coordonnee-item">
            //             <span class="icone-badge">
            //                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            //                     <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            //                 </svg>
            //             </span>
            //             <span>07 53 60 42 21</span>
            //         </a>

            //         <a href="mailto:aboudoubenali@gmail.com" class="coordonnee-item">
            //             <span class="icone-badge">
            //                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            //                     <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            //                     <polyline points="22,6 12,13 2,6"></polyline>
            //                 </svg>
            //             </span>
            //             <span>aboudoubenali@gmail.com</span>
            //         </a>

            //         <a href="https://www.linkedin.com/in/ben-ali-aboudou/" target="_blank" rel="noopener noreferrer" class="coordonnee-item aria-label="LinkedIn">
            //             <span class="icone-badge">
            //                 <img style="width: 30px; height: auto;" src="./images/linkedin.png" alt="LinkedIn">
            //             </span>
            //             <span>Ben-Ali ABOUDOU</span>
            //         </a>

            //         <a href="https://github.com/Ben-TECHPlayer/" target="_blank" rel="noopener noreferrer" class="coordonnee-item" aria-label="GitHub">
            //             <span class="icone-badge">
            //                 <img style="width: 30px; height: auto;" src="./images/github.png" alt="GitHub">
            //             </span>
            //             <span>Ben-TECHPlayer</span>
            //         </a>
            //     </div>

                // <div class="liens-sociaux">
                //     <a href="https://www.linkedin.com/in/ben-ali-aboudou/" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="LinkedIn">
                //         <img src="./images/linkedin.png" alt="LinkedIn">
                //     </a>
                //     <a href="https://github.com/Ben-TECHPlayer/" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="GitHub">
                //         <img src="./images/github.png" alt="GitHub">
                //     </a>
                //     <a href="https://www.youtube.com/@Ben_CR7/" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="YouTube">
                //         <img src="./images/youtube.png" alt="YouTube">
                //     </a>
                //     <a href="https://instagram.com/ben_vivatech26/" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="Instagram">
                //         <img src="./images/instagram.png" alt="Instagram">
                //     </a>
                //     <a href="https://www.facebook.com/@ben.gamings.tc/" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="Facebook">
                //         <img src="./images/facebook.png" alt="Facebook">
                //     </a>
                //     <a href="https://x.com/Ben93_TC/" target="_blank" rel="noopener noreferrer" class="social-badge" aria-label="Twitter">
                //         <img src="./images/twitter.png" alt="Twitter">
                //     </a>
                // </div>
            // </div>
                

        // {/* <form action="https://api.web3forms.com/submit" method="post"> */}
                // <fieldset>Nous contacter</fieldset>

        //         <input type="hidden" name="access_key" value="a38e143d-7397-4d7b-8638-f1ff4ea7f401">
        //         <input type="hidden" name="from_name" value="Portfolio Ben-Ali">
        //         <input type="hidden" name="redirect" value="https://api.web3forms.com/submit/success">

        //         <input type="text" name="last-name" id="nom" placeholder="Votre nom" required>
        //         <input type="text" name="first-name" id="prenom" placeholder="Votre prénom" required>
        //         <input type="email" name="email" id="mail" placeholder="Votre adresse-mail" required>
        //         <input type="tel" name="number-phone" id="numero-telephone" placeholder="Votre numéro de téléphone" required>
        //         <textarea name="avis" id="message" rows="6" placeholder="Votre message"></textarea>

        //         <input type="submit" id="envoyer" name="validation" value="Envoyer le message">
        //     </form>
        // </div>
    );
}