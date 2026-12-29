/**
 * footer.js
 *
 * Reusable footer component.
 */

function renderFooter() {

    const footerContainer = document.getElementById("footer");

    // Do nothing if the current page has no footer container.
    if (!footerContainer) {
        return;
    }

    footerContainer.innerHTML = `

        <footer class="footer">

            <div class="footer-content">

                <!-- Branding -->
                <div class="footer-brand">

                    <h3>Clinic Management System</h3>

                    <p>
                        Supporting better healthcare management
                        through accessible digital services.
                    </p>

                </div>


                <!-- Company links -->
                <div class="footer-column">

                    <h4>Company</h4>

                    <a href="/about">About</a>

                    <a href="/careers">Careers</a>

                    <a href="/press">Press</a>

                </div>


                <!-- Support links -->
                <div class="footer-column">

                    <h4>Support</h4>

                    <a href="/account">Account</a>

                    <a href="/help">Help Center</a>

                    <a href="/contact">Contact</a>

                </div>


                <!-- Legal links -->
                <div class="footer-column">

                    <h4>Legal</h4>

                    <a href="/terms">Terms</a>

                    <a href="/privacy">Privacy Policy</a>

                    <a href="/licensing">Licensing</a>

                </div>

            </div>


            <!-- Copyright -->
            <div class="footer-bottom">

                <p>
                    &copy; ${new Date().getFullYear()}
                    Clinic Management System.
                    All rights reserved.
                </p>

            </div>

        </footer>

    `;
}


// Run footer rendering when the DOM is ready.
if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", renderFooter);

} else {

    renderFooter();
}


// Make function available to other scripts.
window.renderFooter = renderFooter;
