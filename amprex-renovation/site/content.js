const {icon} = require('./icons');
const {gallery, campaign, metrics, photo} = require('./projects');
const cta = '<a class="button" href="/contact/">Check pilot fit <span aria-hidden="true">' + icon("diagonal") + '</span></a>';
const label = text => '<p class="eyebrow"><span></span>' + text + '</p>';
const intro = (tag, title, body) => '<section class="page-intro shell">' + label(tag) + '<h1>' + title + '</h1><p class="lede">' + body + '</p></section>';
function grid(items, className = '') {
  const icons = className === 'scope' ? ['person','stack','ads','chat','reply','report'] : ['focus','play','chat'];
  return '<div class="card-grid ' + className + '">' + items.map(([title, detail], index) =>
    '<article class="card"><span class="step">' + icon(icons[index]) + '<span>0' + (index + 1) + '</span></span><h3>' + title + '</h3><p>' + detail + '</p></article>').join('') + '</div>';
}
const invite = (title = 'Is the pilot right for your business?') => '<section class="shell endcap"><div>' + '<h2>' + title + '</h2><p>Send us your service area, the jobs you take on and your typical project value.</p></div>' + cta + '</section>';
const recommendations = require('./recommendations.json');
const portrait = item => item.slug === 'naseem'
  ? '<span class="initials" aria-hidden="true">NS</span>'
  : '<img src="/assets/testimonials/' + item.slug + '.png" width="48" height="48" alt="" loading="lazy">';
const testimonials = '<section class="shell section" id="recommendations"><div class="section-heading">' + label('LinkedIn recommendations') + '<h2>What clients and collaborators say about Aseer.</h2></div><div class="recommendations-grid">' + recommendations.map(item => '<figure class="recommendation"><figcaption>' + portrait(item) + '<div><strong>' + item.name + '</strong><span>' + item.role + '</span><small>' + item.date + ' · ' + item.relationship + '</small></div></figcaption><blockquote>' + item.quote.split('\n\n').map(text => '<p>' + text + '</p>').join('') + '</blockquote></figure>').join('') + '</div></section>';
const caseUrl = '/case-study/alpamayo-technical-services/';
const caseTitle = 'Social media and ads for Alpamayo Technical Services';
const caseSummary = 'Aseer managed social media, created content and ran ad campaigns for this Dubai technical services business. Managing Director Naseem Saher says the ads brought in leads and new clients.';
const behanceLink = '<a class="text-link" href="https://www.behance.net/gallery/252670033/Socia-Media-MarketingManagement-Case-Studies?platform=direct">View the full case study on Behance <span aria-hidden="true">' + icon("diagonal") + '</span></a>';
const caseFeature = '<section class="shell section project"><div>' + label('Client case study') + '<h2>Alpamayo Technical Services</h2><div class="section-copy"><p>' + caseSummary + '</p><a class="text-link" href="' + caseUrl + '">Read the case study <span aria-hidden="true">' + icon("diagonal") + '</span></a><p>' + behanceLink + '</p></div></div>' + campaign() + '</section>';
const founder = '<section class="shell section founder"><img src="/assets/site/aseer-khan.webp" alt="Aseer Khan" width="540" height="540" loading="lazy"><div>' + label('Founder') + '<h2>Aseer Khan</h2><p class="lede">Aseer is the founder of AMPREX, a social media marketer based in Karachi, Pakistan.</p></div></section>';
const steps = [
  ['Check your market', 'We check what you build, where you work, how much your projects cost and how many more jobs you can take on. Then we estimate what you’d need to spend on ads.'],
  ['Show your work', 'We update your profile and use your project photos, videos and walkthroughs to make posts and Meta ads. If your company is new, we can use sample designs and past work you have permission to show.'],
  ['Screen enquiries and follow up', 'We follow up with homeowners who enquire through your form or WhatsApp. We check the job, budget and timing before passing qualified requests to you.']
];
const scope = [
  ['Social media profiles', 'We update your bio, highlights and pinned projects so homeowners can see what you build and where to request a quote.'],
  ['Monthly content', 'Choose 12, 20 or 25 posts per month. We use your photos and footage to create project walkthroughs, before and after posts and cost breakdowns. We’ll send you a shot list when we need more footage.'],
  ['Four new Meta ad creatives a month', 'We run ads in the areas you serve. We test new ads and show them again to people who interacted with your page or profile.'],
  ['Quote request forms and WhatsApp', 'We ask homeowners where they live, what they want done, what they can spend and when they want to start.'],
  ['Following up with homeowners', 'We reply to enquiries, check any missing details and follow up after you send a quote. You take the calls, visit the site and price the work.'],
  ['Weekly reporting', 'Each week we report how many qualified requests came in, what each one cost and which ones moved to a call or site visit.']
];
const checks = ['Homeowner or someone who can approve the project', 'Inside your agreed service area', 'A project type you take on', 'Meets your agreed minimum budget', 'Plans to start within six months', 'Valid phone or WhatsApp and agrees to a quote conversation or site visit'];
const qualification = '<ul class="checklist">' + checks.map(item => '<li>' + item + '</li>').join('') + '</ul>';
const guarantee = 'If we miss the agreed target after 60 days and you’ve met the pilot conditions, we keep working without charging our service fee until we reach that target. You continue paying Meta directly for ads.';
const faq = [
  ['Do you work with new renovation companies?', 'Yes, when the team can show its experience honestly. You can use sample designs, the owner’s story or past jobs you have permission to show. Being willing to get on camera and having a clear offer for your first client helps.'],
  ['Do you work outside Pakistan?', 'Yes. We work remotely and agree on your service area, language and time zone before we start.'],
  ['Who pays for the ads?', 'You pay Meta directly. Ad spend is separate from the AMPREX fee. We agree the budget before signing based on your market and project values.'],
  ['Who responds to quote requests?', 'AMPREX replies to homeowners, checks whether the project fits and follows up. Your team takes calls, visits sites and prepares quotes.'],
  ['What happens if the agreed target is missed?', 'For eligible pilots, we agree on the target in writing before we start. ' + guarantee]
];
const faqMarkup = '<div class="faq-list">' + faq.map(([q, a]) => '<details><summary>' + q + '</summary><p>' + a + '</p></details>').join('') + '</div>';
const guideImages = ['lounge', 'craft', 'kitchen'];
const articles = [
  {slug:'what-counts-as-a-qualified-quote-request', title:'What counts as a qualified quote request?', desc:'Six checks to run before you send a renovation enquiry to your sales team.', body:'<p>Before you call a homeowner back, check whether their project fits the type of work you do, the areas you serve and the budget you need.</p>' + qualification + '<p>Leave out spam, repeat submissions and job applications. Agree on what counts before you run the first ad.</p>'},
  {slug:'what-to-film-on-a-renovation-job', title:'What to film on a renovation job', desc:'A simple phone shot list for renovation businesses that want to show their work.', body:'<h2>Before work starts</h2><p>Get the homeowner’s permission before filming or publishing. Record a wide shot from the doorway and one close shot of the issue the renovation is meant to solve.</p><h2>While work is underway</h2><p>Film one part of the process homeowners usually don’t see. Explain what you chose to do and how it changes the finished room.</p><h2>On handover day</h2><p>Repeat the wide shot from the same spot. Walk the homeowner through the finished space and capture a few material and joinery details. Save the original files so the footage can be used for both organic posts and ads.</p>'},
  {slug:'follow-up-for-renovation-enquiries', title:'How to follow up on renovation enquiries', desc:'What to ask in your first reply and when to book a call or site visit.', body:'<h2>Respond the same business day</h2><p>Confirm the project type and service area. Ask what they want done, when they want to start and whether their budget is within your usual range.</p><h2>Offer a specific next step</h2><p>When the project fits, give them a choice of times for a quote conversation or site visit. Record the outcome so the team knows who still needs a reply.</p><h2>Follow up after sending the quote</h2><p>Ask if any part of the scope needs explaining and agree on a sensible date to check back. Track these outcomes alongside the cost of getting the enquiry.</p>'}
];
const home = `
<section class="hero shell">
  <div class="hero-copy">${label('Marketing for renovation companies')}
    <h1><span>Show the work.</span> <em>Win the quote.</em></h1>
    <p class="lede">We help <strong>home service</strong> and <strong>renovation companies</strong> turn completed projects into <strong>15 qualified quote requests within 60 days.</strong></p>
    <p class="lede">We create the content, run your ads and follow up with homeowners. You take the calls.</p>
    <div class="hero-actions">${cta}<a class="text-link" href="/service/">See what’s included <span aria-hidden="true">${icon("diagonal")}</span></a></div>
    <p class="hero-note">If we miss the agreed target, we work free until we reach it. Eligible pilots only. You still pay Meta for ads. <a href="/service/#pilot-terms">See pilot terms.</a></p>
  </div>
  ${gallery}
</section>
${metrics}
<section class="shell section split story"><div><h2>Give homeowners a look at your finished jobs.</h2></div><div class="section-copy"><p>You’ve got before and after photos on your phone, but the people you want to reach may never see them. And when an enquiry comes in, it could be for a smaller job or a suburb you don’t cover.</p><p>We put your projects in front of homeowners in your service area and ask about their job and budget before your team spends time on a call.</p></div></section>
<section class="shell section" id="process"><div class="section-heading">${label('How it works')}<h2>The Show The Work System</h2><p>Over 90 days, we turn your project photos and videos into local ads and follow up with the homeowners who respond.</p></div>${grid(steps, 'process-steps')}<a class="text-link inset-link" href="/service/">Explore the pilot <span aria-hidden="true">${icon("diagonal")}</span></a></section>
<section class="shell section split audience"><div>${photo('lounge')}</div><div class="section-copy">${label('Who we work with')}<h2>Who the pilot is for</h2><p>We work remotely with home renovation, interior renovation and related home service businesses. Established teams can show completed projects. New companies can show the team’s past experience, sample designs and their process.</p><p>It works best when you can take on at least two more projects a month, take calls the same business day, and work on projects that can support paid ads.</p><a class="text-link" href="/about/">See what makes a good fit <span aria-hidden="true">${icon("diagonal")}</span></a></div></section>
<section class="shell section split"><div>${label('Quote quality')}<h2>What counts as a qualified quote request?</h2><p>We agree the rules before your ads run. Spam, duplicates and job seekers are excluded.</p></div>${qualification}</section>
<section class="shell section split"><div>${label('Frequently asked')}<h2>Questions about the pilot</h2></div>${faqMarkup}</section>
${caseFeature}
${testimonials}
${invite()}`;
const services = intro('The offer', 'The Show The Work System', 'We turn completed projects into content and Meta ads for home service and renovation companies. For 90 days, we follow up with homeowners who enquire. You take the calls and quote the work.') +
  '<section class="shell section compact"><div class="section-heading"><h2>What we do for renovation companies</h2></div>' + grid(scope, 'scope') + '</section>' +
  '<section class="shell section split service-example"><div>' + label('How it looks in practice') + '<h2>One kitchen renovation, from finished project to quote request.</h2>' + photo('kitchen') + '</div><ol class="workflow-list"><li><strong>Capture the work.</strong> Your team films the same angle before and after the renovation. We turn it into a short walkthrough, project post and ads for homeowners in the areas you cover.</li><li><strong>Check the fit.</strong> When someone responds, your form or WhatsApp questions ask where they live, what they want renovated, their budget and when they want to start.</li><li><strong>Move it to a quote.</strong> We follow up to confirm the details and pass qualified requests to your team. You call the homeowner to discuss the kitchen or arrange a site visit.</li></ol></section>' +
  '<section class="shell section split" id="pilot-terms"><div>' + label('Pilot terms') + '<h2>15 qualified quote requests in the first 60 days.</h2><p>Where the market check supports it, we confirm this target and the guarantee in writing before the pilot. If the market calls for a different target, we agree it before you sign.</p></div><div class="section-copy"><p>' + guarantee + '</p><p>To qualify, supply project material we can use, approve content within 48 hours, take calls the same business day, keep the agreed ad budget running and share outcomes weekly.</p></div></section>' +
  '<section class="shell section split"><div><h2>What counts as a qualified quote request?</h2><p>Each request needs to meet all six checks. Spam, duplicates and job seekers are excluded.</p></div>' + qualification + '</section>' +
  '<section class="shell section split"><div><h2>Reviews, past clients and competitors</h2></div><div class="section-copy"><p>We help you ask for reviews, write a message to past clients and look at how local competitors show their work.</p><p>After the first 90 days, continued work is month to month.</p></div></section>' + invite();
const about = intro('About AMPREX', 'Marketing built around the work you do.', 'AMPREX works remotely with home service and renovation companies. We help homeowners see what goes into your projects and give them a clear path to request a quote.') +
  '<section class="shell section split compact"><div><h2>Your work gives us something real to show.</h2></div><div class="section-copy"><p>For established teams, we start with completed work, project photos, walkthroughs and customer feedback you can share. For a new company, we can work with the owner’s experience, sample designs and the process you use on site. Past projects are shown with permission and credited honestly.</p><p>We check your market, service area, project value and whether your team can handle new enquiries. We agree on language, time zone and local budget before signing.</p></div></section>' +
  '<section class="shell section compact"><h2>A good fit for the pilot</h2>' + grid([['Relevant work to show','Completed projects, sample designs or permission to share the team’s previous work.'],['Capacity for new jobs','Room for at least two more projects a month and a sensible minimum project value.'],['Availability for calls','An owner or team member who can take calls the same business day and share outcomes weekly.']]) + '</section>' + founder + testimonials + invite();
const contact = `
<section class="shell contact-layout">
  <div class="contact-copy">${label('Check pilot fit')}<h1>Tell us what you build.</h1>
    <p class="lede">Tell us which jobs you take, where you work and your typical project value. That helps us check whether the pilot makes sense for your business.</p>
    <p>Prefer email? <a class="text-link" href="mailto:hello.amprex@gmail.com">hello.amprex@gmail.com</a></p>
  </div>
  <form class="enquiry-form" data-pilot-form method="post" action="/api/contact">
    <p class="form-title">Your business</p>
    <div class="form-grid">
      <label for="name">Your name<input id="name" name="name" autocomplete="name" maxlength="120" required></label>
      <label for="company">Company name<input id="company" name="company" autocomplete="organization" maxlength="160" required></label>
      <label for="email">Work email<input id="email" name="email" type="email" autocomplete="email" maxlength="254" required></label>
      <label for="phone">Phone or WhatsApp<input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="64" required></label>
      <label for="area">City and service area<input id="area" name="area" maxlength="170" required></label>
      <label for="project">Typical project type<input id="project" name="projectType" maxlength="200" required></label>
      <label class="wide" for="message">Tell us about your projects<textarea id="message" name="message" rows="4" maxlength="4000" required aria-describedby="message-note"></textarea><small id="message-note">Include your typical project value, availability and a link to your work if you have one.</small></label>
    </div>
    <div hidden><label for="website-hp">Leave this empty<input id="website-hp" name="website" tabindex="-1" autocomplete="off"></label></div>
    <p class="fine">We use these details to respond to your enquiry. Read our <a href="/legal-pages/privacy-policy/">privacy policy</a>.</p>
    <button class="button" type="submit"><span data-button-label>Send my enquiry</span> <span aria-hidden="true">${icon("diagonal")}</span></button>
    <div class="amprex-form-status" role="status" aria-live="polite"></div>
  </form>
</section>`;
const blog = intro('Field notes', 'Marketing notes for renovation companies.', 'What to film on site, how to screen enquiries and what to say after you send a quote.') +
  '<section class="shell section compact"><h2>Latest guides</h2><div class="card-grid">' + articles.map((a, i) => '<article class="card article-card">' + photo(guideImages[i]) + '<h3><a href="/blog/' + a.slug + '/">' + a.title + '</a></h3><p>' + a.desc + '</p><span aria-hidden="true">' + icon("diagonal") + '</span></article>').join('') + '</div></section>' + invite();
const caseStudies = intro('Resources', 'Case studies', 'How Aseer Khan managed social media and ran ads for Alpamayo Technical Services in Dubai.') + caseFeature + invite();
const alpamayo = intro('Client case study · Dubai, UAE', caseTitle, 'Social media management, content creation and ad campaigns for a technical services business.') +
  '<article class="shell case-detail"><div class="prose"><a class="text-link" href="/case-study/">← All case studies</a><h2>Where the client started</h2><p>Alpamayo hired Aseer Khan to manage its social media presence. In his LinkedIn recommendation, Managing Director Naseem Saher describes the business as starting from zero on social media.</p><h2>What Aseer did</h2><p>Aseer created content, managed the company’s social platforms and ran ad campaigns.</p><h2>What the client reported</h2><p>Naseem says the company built an active social presence and that the ad campaigns brought in leads and new clients.</p><blockquote class="case-quote"><p>“He successfully grew our social presence from zero to a strong, engaging brand, and his ad strategies even brought us real leads and new clients.”</p><footer>Naseem Saher MBA, Founder &amp; Managing Director · LinkedIn recommendation, September 6, 2025</footer></blockquote><p>' + behanceLink + '</p></div>' + campaign(true) + '</article>' + invite();
const privacy = intro('AMPREX', 'Privacy policy', 'How we handle information when you visit our website, send an enquiry or subscribe to Field Notes.') +
  '<article class="shell prose"><h2>Information we collect</h2><p>We collect details you choose to share, such as your name, email, phone number and information about your business. If you subscribe, we receive the email address you submit. Website technologies may collect device, browser and visit information.</p><h2>How we use it</h2><p>We use enquiry information to respond and assess whether our services fit your business. We use subscription information to send updates you request. Our site uses analytics and conversion measurement to understand visits and successful submissions.</p><h2>Analytics and advertising</h2><p>Google Analytics loads after you allow analytics. You can change your choice using Analytics preferences. The site also uses the Meta Pixel to measure visits and completed forms. When enabled, our server can send conversion data to Meta to help measure ad performance. This can include hashed contact information and browser information. Your browser settings can also limit cookies.</p><h2>Service providers and external links</h2><p>Hosting, email delivery and measurement providers help operate the site. External websites have their own privacy policies.</p><h2>Contact us</h2><p>To ask about your information, request a correction or deletion, or unsubscribe, email <a href="mailto:hello.amprex@gmail.com">hello.amprex@gmail.com</a>.</p></article>';
module.exports = [
  {path:'/', title:'Marketing for Renovation Companies', desc:'AMPREX helps home service and interior renovation companies turn project photos into qualified quote requests by running Meta ads and following up with homeowners.', body:home, className:'home'},
  {path:'/service/', title:'Renovation Marketing Pilot', desc:'Explore the AMPREX Show The Work System for renovation companies. We create content, run Meta ads and follow up with homeowners.', body:services},
  {path:'/about/', title:'About Our Renovation Marketing Agency', desc:'Learn who AMPREX works with and what makes a home service or renovation company a good fit for the quote request pilot.', body:about},
  {path:'/contact/', title:'Check Your Renovation Marketing Pilot Fit', desc:'Tell AMPREX about your renovation company, service area and project types. We’ll check whether our quote request pilot fits your business.', body:contact},
  {path:'/blog/', title:'Marketing Guides for Renovation Companies', desc:'Practical guides for renovation businesses on filming project content, qualifying quote requests and following up with homeowners.', body:blog},
  ...articles.map((a, i) => ({path:'/blog/' + a.slug + '/', title:a.title, desc:a.desc, body:intro('Field notes', a.title, a.desc) + '<article class="shell prose"><a class="text-link" href="/blog/">← All field notes</a>' + photo(guideImages[i]) + a.body + '</article>' + invite()})),
  {path:'/case-study/', title:'Case Studies', desc:'Read the Alpamayo Technical Services case study and see how Aseer Khan approached content, social media and ads for a Dubai services business.', body:caseStudies, className:'case-index'},
  {path:caseUrl, title:caseTitle, desc:'How Aseer Khan managed social media and advertising for Alpamayo Technical Services in Dubai, with results reported by the client.', body:alpamayo, className:'case-page'},
  {path:'/legal-pages/privacy-policy/', title:'Privacy Policy', desc:'Read how AMPREX handles enquiry information, site analytics and newsletter subscriptions.', body:privacy},
  {path:'/404/', title:'Page Not Found', desc:'The page you were looking for may have moved.', body:intro('404', 'This page has moved or no longer exists.', 'Explore the AMPREX renovation marketing pilot or contact us about your business.') + '<div class="shell missing-actions"><a class="button" href="/">Back to home <span aria-hidden="true">' + icon("diagonal") + '</span></a>' + cta + '</div>', noindex:true}
];
