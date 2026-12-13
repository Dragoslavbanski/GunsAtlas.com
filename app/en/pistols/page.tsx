import Header from "../../../components/Header";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import TableOfContents from "./components/TableOfContents";
import styles from "./pistols.module.css";
import Image from "next/image";

export default function PistolsPage() {
  return (
    <>
      <Header lang="en" />
      <Hero />

      <section className={styles.heroInfo}>
        <p>HISTORY • CONSTRUCTION • COMPONENTS • TECHNOLOGY</p>
      </section>

      <main className={styles.page}>
        <div className={styles.container}>
          <h1>Pistols</h1>

          <TableOfContents />

          <Intro />

          
          <section id="pistol-construction">
            <h2>Construction and Main Components of Pistols</h2>

            <p>
              Modern pistols consist of numerous individual parts and
              components that interact with one another and function as
              a unified mechanical system. Despite differences in
              construction, operating principles and materials, most
              models share a number of basic elements that perform
              similar functions.
            </p>

            <p>
              Each of these components has a specific purpose and
              contributes to the operation of the firearm — from
              retaining and feeding ammunition to firing and preparing
              the firearm for the next shot. The exact position, shape
              and design of individual parts can vary considerably
              between different models and manufacturers.
            </p>

            <h3 className={styles.pistolModelTitle}>
              Pietro Beretta 92FS
            </h3>

            <Image
              src="/images/pistols/Beretta 92 EN.png"
              alt="Beretta 92"
              width={900}
              height={600}
              className={styles.pistolImage}
            />

            <p className={styles.pistolImageCaption}>
              <strong>
                The Beretta 92FS shown in the illustration
              </strong>{" "}
              is a representative model of a semi-automatic pistol
              featuring an exposed hammer and a double-action/single-action
              (DA/SA) trigger mechanism. It is equipped with an ambidextrous
              manual safety mounted on the slide, which also functions as
              a decocker.
              <br /><br />
              The pistol uses a short-recoil operating system with a
              falling locking block. This design provides mechanical
              locking between the barrel and the slide during the initial
              phase of firing.
            </p>

            
            <div className={styles.componentsSection}>
              <h3>Main Components of the Pistol</h3>

              <p>
                Despite differences in the design of individual models,
                modern pistols share a number of basic components, each
                performing specific functions. Their shape, position and
                construction may vary depending on the manufacturer.
              </p>

              <div className={styles.componentsList}>
                <article className={styles.componentItem}>
                  <h4>Frame</h4>
                  <p>
                    The frame is the main supporting structure of the pistol,
                    to which the other major components are attached or
                    within which they are housed. It contains the trigger
                    mechanism, grip and magazine well. In most designs, it
                    also incorporates the rails along which the slide
                    moves. Frames can be made of steel, aluminium alloys
                    or polymer materials. The Beretta 92FS has an
                    aluminium alloy frame.
                  </p>
                </article>

                <article className={styles.componentItem}>
                  <h4>Slide</h4>
                  <p>
                    The slide is the movable component located at the top
                    of the pistol. It travels along the frame rails and
                    performs several essential functions: it closes the
                    rear of the barrel, participates in extracting and
                    ejecting the spent cartridge case, and feeds the next
                    cartridge from the magazine. Depending on the design,
                    it may house the firing pin, extractor, sights and
                    other components. On the Beretta 92FS, the slide is
                    made of steel and operates together with the barrel
                    and locking block.
                  </p>
                </article>

                <article className={styles.componentItem}>
                  <h4>Barrel</h4>
                  <p>
                    The barrel is a metal tube through which the bullet
                    travels when the pistol is fired. Its inner surface
                    usually contains rifling, which imparts a rotational
                    movement to the bullet and contributes to its
                    stability in flight. In semi-automatic pistols, the
                    barrel interacts with the slide and locking mechanism.
                    The Beretta 92FS has a barrel approximately 125 mm
                    long with six right-hand rifling grooves. The model
                    uses a short-recoil operating system with a falling
                    locking block.
                  </p>
                </article>

                <article className={styles.componentItem}>
                  <h4>Chamber</h4>
                  <p>
                    The chamber is the space formed at the rear of the
                    barrel in which the cartridge is positioned before
                    firing. Its dimensions and shape correspond to the
                    ammunition used. During firing, the chamber supports
                    the cartridge case and withstands the pressure
                    generated by the propellant gases. In semi-automatic
                    pistols, the chamber is usually an integral part of
                    the barrel rather than a separate component. In
                    revolvers, cartridges are placed in individual
                    chambers formed in the cylinder.
                  </p>
                </article>

                <article className={styles.componentItem}>
                  <h4>Magazine</h4>
                  <p>
                    The magazine stores and feeds ammunition into the
                    chamber. In most modern semi-automatic pistols, it
                    is detachable and fits into a magazine well located
                    in the grip. Its main components include the magazine
                    body, follower, spring and floorplate. Depending on
                    the design, cartridges may be arranged in a single
                    or double column. The standard Beretta 92FS magazine
                    is a double-column design with a capacity of
                    15 cartridges.
                  </p>
                </article>
              </div>
            </div>

            
                <article className={styles.componentItem}>
                  <h4>Grip</h4>
                  <p>
                    The grip is the part of the pistol designed to be held
                    in the hand. It is located at the lower rear of the
                    frame and provides convenient access to the trigger
                    and control of the firearm. Its design varies between
                    models: it may be formed as an integral part of the
                    frame or fitted with separate side panels known as
                    grip panels. The materials used and the shape of the
                    grip affect ergonomics and handling. On the Beretta
                    92FS, the grip is formed as part of the aluminium
                    frame and is fitted with two separate side panels.
                  </p>
                </article>

                <article className={styles.componentItem}>
                  <h4>Grip Panels</h4>
                  <p>
                    Grip panels are the side plates attached to the frame
                    of the pistol. They can be made of polymer, wood,
                    metal or other materials. Their surfaces are often
                    textured to provide a better grip. On some luxury
                    and collector models, grip panels may feature
                    decorative finishes, engraved details or inserts.
                    The Beretta 92FS uses two separate grip panels.
                  </p>
                </article>

                <article className={styles.componentItem}>
                  <h4>Trigger</h4>
                  <p>
                    The trigger is the movable component through which
                    the shooter activates the trigger mechanism. Pulling
                    it releases the firing mechanism and allows the
                    firearm to discharge. Depending on the design,
                    pistols may use single-action (SA), double-action
                    (DA), or double-action/single-action (DA/SA)
                    mechanisms. The Beretta 92FS uses a DA/SA
                    trigger mechanism.
                  </p>
                </article>

                <article className={styles.componentItem}>
                  <h4>Trigger Guard</h4>
                  <p>
                    The trigger guard is the protective element
                    surrounding the space around the trigger. Its
                    primary purpose is to protect the trigger from
                    being accidentally caught or pressed by external
                    objects. On most modern pistols, it is formed
                    as an integral part of the frame.
                  </p>
                </article>

                <article className={styles.componentItem}>
                  <h4>Safety</h4>
                  <p>
                    A safety is a mechanism or system of mechanisms
                    designed to prevent unintended discharge.
                    Depending on the design, safeties may be manual
                    or automatic. Different models use solutions
                    such as trigger safeties, grip safeties and
                    other systems. On the Beretta 92FS, the manual
                    safety is mounted on the slide and also
                    functions as a decocker.
                  </p>
                </article>

                
                <article className={styles.componentItem}>
                  <h4>Hammer</h4>
                  <p>
                    The hammer is a component of the firing mechanism
                    that, when released, moves under spring pressure.
                    Depending on the design, it strikes the firing pin
                    or directly impacts the cartridge primer. Hammers
                    may be exposed or concealed within the firearm's
                    frame. The Beretta 92FS features an exposed hammer.
                  </p>
                </article>

                <article className={styles.componentItem}>
                  <h4>Sights</h4>
                  <p>
                    The front and rear sights are the primary elements
                    of a pistol's mechanical sighting system. They are
                    used to aim the firearm by aligning the front sight
                    with the rear sight. Depending on the model, they
                    may be fixed or adjustable and may feature
                    contrasting or luminous markings for improved
                    visibility. On the standard Beretta 92FS, the front
                    sight is fixed, while the rear sight is mounted
                    at the rear of the slide.
                  </p>
                </article>

                <article className={styles.componentItem}>
                  <h4>Magazine Release Button</h4>
                  <p>
                    The magazine release mechanism retains the magazine
                    in the frame and allows it to be released when
                    removal is required. Depending on the design, it
                    may be located on either side of the grip. On some
                    models, the button can be repositioned or configured
                    for left- or right-handed use. For example, the
                    Walther P99 has an ambidextrous design, while the
                    magazine release button on Glock pistols of
                    generations 4 and 5 can be reversed for use
                    on the opposite side.
                  </p>
                </article>

                <article className={styles.componentItem}>
                  <h4>Takedown Mechanism</h4>
                  <p>
                    The takedown mechanism allows the slide to be
                    separated from the frame during field stripping
                    of the pistol. Depending on the design, it may
                    consist of a button, lever or another movable
                    component. On the Beretta 92FS, field stripping
                    is performed using a button and a rotating lever
                    located on the left side of the frame. Glock
                    pistols use an ambidextrous takedown lever, while
                    on the Walther PPK and the Makarov pistol, the
                    trigger guard is pulled downward to release
                    the slide.
                  </p>
                </article>

                       <div className={styles.glockSection}>
              <h3>Glock 26 Gen4</h3>

              <div className={styles.glockImages}>
                <div className={styles.glockImageWrapper}>
                  <Image
                    src="/images/pistols/Glock 26 EN.png"
                    alt="Glock 26 Gen4"
                    width={900}
                    height={600}
                    className={styles.glockImage}
                  />
                </div>

                <div className={styles.glockImageWrapper}>
                  <Image
                    src="/images/pistols/Glock 26 razgloben EN.png"
                    alt="Glock 26 Gen4 disassembled"
                    width={900}
                    height={600}
                    className={styles.glockImage}
                  />
                </div>
              </div>
            </div>

            <div className={styles.glockDescription}>
              <p>
                <strong>Glock 26</strong> is a compact semi-automatic pistol
                featuring a striker-fired mechanism, with no exposed hammer.
                The frame is made of polymer, while the slide and barrel
                are made of steel.
              </p>

              <p>
                The model uses the <strong>Safe Action</strong> trigger
                system, which incorporates three automatic mechanical
                safeties: a trigger safety, a firing pin safety and a
                drop safety designed to prevent unintended discharge
                if the firearm is dropped. Unlike pistols such as the
                Beretta 92FS, the Glock 26 has no external manual safety
                that the shooter must engage and disengage separately.
              </p>

              <p>
                This design is characterized by simplified external
                controls and compact dimensions, with the Glock 26
                representing the subcompact pistol category in
                9×19 mm calibre.
              </p>
            </div>

            <div className={styles.glockTechnicalDetails}>
              <article>
                <p>
                  <strong className={styles.glockTerm}>
                    Trigger Safety
                  </strong>{" "}
                  is an automatic mechanical safety incorporated into
                  the trigger itself. It usually consists of a small
                  movable lever or tab located in the front section
                  of the trigger. It blocks trigger movement unless
                  it is pressed simultaneously with the trigger.
                  Its purpose is to reduce the likelihood of
                  unintended activation caused by lateral pressure
                  or by the trigger catching on an external object.
                </p>

                <p>
                  Similar solutions are used not only by Glock but
                  also by several other manufacturers, including{" "}
                  <strong>Walther</strong> (P99, PPQ and PDP),{" "}
                  <strong>Heckler &amp; Koch</strong> (VP9),{" "}
                  <strong>CZ</strong> (P-10) and{" "}
                  <strong>Smith &amp; Wesson</strong> (M&amp;P).
                  In these models, the safety is integrated into
                  the trigger, although its construction differs.
                </p>
              </article>

              <article>
                <p>
                  <strong className={styles.glockTerm}>
                    Locking Lug
                  </strong>{" "}
                  is a shaped feature in the lower rear section
                  of the barrel that forms part of the pistol's
                  locking system. In Glock's design, it interacts
                  with the locking block located in the frame and
                  ensures the correct position and movement of
                  the barrel relative to the slide.
                </p>

                <p>
                  Glock uses a short-recoil system in which the
                  barrel tilts downward during unlocking — a
                  variation of the Browning-type locking system.
                  In the locked position, the upper part of the
                  barrel's chamber area engages with the ejection
                  port in the slide. This allows the barrel and
                  slide to move together during the initial phase
                  of the cycle before separating during unlocking.
                </p>
              </article>

              <article>
                <p>
                  <strong className={styles.glockTerm}>
                    Recoil Spring
                  </strong>{" "}
                  is a component of the recoil mechanism in a
                  semi-automatic pistol. It absorbs energy as the
                  slide moves rearward by compressing, then uses
                  the stored energy to return the slide to its
                  forward position.
                </p>

                <p>
                  In this way, the spring assists the forward
                  movement of the slide, the feeding of the next
                  cartridge from the magazine into the chamber
                  and the restoration of the firearm's locked
                  position. It also limits the impact force when
                  the slide reaches its rearmost position and
                  reduces stress on the construction.
                </p>

                <p>
                  On the <strong>Glock 26</strong>, the recoil
                  spring is part of a combined recoil spring
                  assembly, which also includes a guide element.
                </p>
              </article>
            </div>

                        <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "30px",
                margin: "30px 0",
              }}
            >
              <div style={{ textAlign: "center" }}>
                <h3>Walther PPK/S</h3>
                <Image
                  src="/images/pistols/walther_ppk.png"
                  alt="Walther PPK/S"
                  width={900}
                  height={600}
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    margin: "0 auto",
                  }}
                />
              </div>

              <div style={{ textAlign: "center" }}>
                <h3>Modernized Makarov</h3>
                <Image
                  src="/images/pistols/Makarov M.png"
                  alt="Modernized Makarov"
                  width={900}
                  height={600}
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    margin: "0 auto",
                  }}
                />
              </div>
            </div>

            <h3>Walther PPK and the Makarov Pistol (PMM)</h3>

            <p>
              The German <strong>Walther PPK</strong> was one of the
              design influences that played a significant role in the
              development of the Soviet Makarov pistol. During the
              development of the PM, a number of design solutions and
              principles characteristic of the Walther PP/PPK pistols
              were adopted. Nevertheless, the Makarov is not a direct
              copy of the German model, but an independent design with
              its own constructional features.
            </p>

            <p>
              Both pistols share a similar overall design and use a
              <strong> straight blowback operating system</strong>.
              In this system, the barrel is fixed to the frame and does
              not participate in the reloading cycle by moving or tilting.
              After a shot, the slide moves rearward under the pressure
              exerted on the cartridge case, while the recoil spring
              returns it to its forward position.
            </p>

            <p>
              Both models feature a
              <strong>
                {" "}double-action/single-action trigger mechanism (DA/SA)
              </strong>.
              With the hammer down, pulling the trigger both cocks and
              releases the hammer. When the hammer is already cocked,
              the trigger performs only the function of releasing it.
            </p>

            <p>
              Similarities can also be found in their field-stripping
              mechanisms. On both pistols, the trigger guard is pulled
              downward to release the slide so that it can be separated
              from the frame.
            </p>

            <p>
              Although the barrels of both the <strong>Walther PPK</strong>
              {" "}and the Makarov pistol are fixed to the frame, their
              mounting methods differ. On the Walther PPK, the barrel
              is secured to the frame by means of a pin, whereas on the
              Makarov it is mounted in a special sleeve attached to the
              frame. On both models, the barrel remains in place during
              standard field stripping, and its removal requires
              specialized gunsmithing.
            </p>

            <p>
              Despite their shared design principles, the two models
              differ in the construction of individual mechanisms and
              components, including the firing and safety mechanisms.
              The Makarov pistol represents an independent development
              of this concept, adapted to the requirements of the
              Soviet armed forces.
            </p>

          </section>

          <section id="pistol-trigger-mechanisms">
            <h2>
              Main Types of Trigger Mechanisms Used in Pistols
            </h2>

            <p>
              The trigger mechanism determines how the firing pin or
              hammer is cocked and released, as well as the trigger
              pull weight and travel during firing. Four main systems
              are used in modern pistols:
            </p>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  Single Action — SA (Single Action)
                </strong>
              </p>

              <p>
                In this system, pulling the trigger performs only one
                function: releasing the already-cocked hammer. Before
                the first shot, the hammer must be cocked manually or
                by cycling the slide. After firing, the rearward
                movement of the slide automatically cocks the hammer
                for the next shot.
              </p>

              <p>
                <em>Characteristics:</em> A very short and light trigger
                pull, which facilitates accurate shooting.
              </p>

              <p>
                <em>Examples:</em> Colt M1911, Browning Hi-Power, TT-33.
              </p>
            </article>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  Double Action / Single Action — DA/SA
                </strong>
              </p>

              <p>
                A combined mechanism that allows the pistol to be fired
                with either the hammer down or cocked. With the hammer
                down, the first trigger pull is longer and heavier
                because it both cocks and releases the hammer
                (double-action mode). After the first shot, the slide
                cocks the hammer, and all subsequent shots are fired
                in single-action mode, with a lighter and shorter
                trigger pull.
              </p>

              <p>
                <em>Characteristics:</em> A high level of safety when
                carrying the pistol with a cartridge in the chamber,
                without the need for an engaged manual safety. These
                pistols usually feature a lever for safely lowering
                the hammer — a <em>decocker</em>.
              </p>

              <p>
                <em>Examples:</em> Beretta 92FS, Walther PP/PPK,
                Makarov pistol (PM), SIG Sauer P226.
              </p>
            </article>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  Double Action Only — DAO
                </strong>
              </p>

              <p>
                In this mechanism, the hammer remains in the lowered
                position after each shot. Every time the trigger is
                pulled, it both cocks and releases the hammer.
              </p>

              <p>
                <em>Characteristics:</em> An equally long and heavy
                trigger pull for every shot, with most models lacking
                an external manual safety.
              </p>

              <p>
                <em>Examples:</em> SIG Sauer DAK variants, Beretta 92D,
                and most traditional double-action revolvers.
              </p>
            </article>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  Striker-Fired Systems
                </strong>
              </p>

              <p>
                Instead of an external or internal hammer, these
                pistols use a spring-loaded firing pin (striker)
                located inside the slide. When the slide cycles,
                it partially or fully cocks the striker, and pulling
                the trigger completes the cocking process and releases it.
              </p>

              <p>
                <em>Characteristics:</em> Consistent trigger pull
                characteristics from the first shot to the last,
                fewer externally moving parts and a low bore axis.
              </p>

              <p>
                <em>Examples:</em> Glock series, Heckler &amp; Koch
                VP9 / SFP9, SIG Sauer P320, Walther PDP.
              </p>
            </article>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  Safe Action System (Partially Cocked Striker — Glock)
                </strong>
              </p>

              <p>
                A specific variation of the striker-fired system,
                developed and patented by Gaston Glock. When the
                slide cycles, it only partially cocks the striker
                (approximately 50–60%), which is not sufficient
                to ignite a primer in the event of an accidental
                drop. Pulling the trigger performs two functions:
                it first completes the cocking of the striker and
                then releases it.
              </p>

              <p>
                <em>Difference from conventional striker-fired systems:</em>
                {" "}Pistols such as the Walther PDP and SIG Sauer P320
                use a <strong>fully cocked striker</strong> (Single
                Action Striker-Fired), resulting in a shorter and
                more distinct trigger pull. In contrast, the Glock
                trigger always completes the cocking process, making
                its operation closer to a light DAO-type trigger pull.
              </p>

              <p>
                <em>Examples:</em> All standard Glock models
                (G17, G19, G26, G43).
              </p>
            </article>
          </section>

          <section id="pistol-automatic-systems">
            <h2>
              Main Pistol Operating Systems and Slide Locking Mechanisms
            </h2>

            <p>
              In semi-automatic pistols, the pressure of the propellant
              gases drives the bullet forward and the cartridge case
              backward against the slide. To prevent the slide from
              opening prematurely before the bullet leaves the barrel,
              various mechanical designs are used:
            </p>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  Short Recoil with Toggle-Lock Mechanism
                </strong>
              </p>

              <p>
                One of the most recognizable historical systems,
                developed by Hugo Borchardt and refined by Georg Luger.
                The slide assembly consists of two hinged links that
                are aligned in a straight line in the locked position
                and rest against the frame. When fired, the barrel and
                slide move rearward together until the toggle joint
                encounters the frame's cam surfaces, causing it to
                bend upward like a human knee and unlock the slide.
              </p>

              <p>
                <em>Characteristics:</em> Exceptionally smooth and
                balanced operation, but complex manufacturing and
                high sensitivity to dust and contamination.
              </p>

              <p>
                <em>Examples:</em> Luger P08, Borchardt C-93.
              </p>
            </article>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  Straight Blowback
                </strong>
              </p>

              <p>
                In this design, the slide is not mechanically locked
                to the barrel. It is held in its forward position
                solely by its own mass and the force of the recoil
                spring, while the barrel is fixed to the frame.
              </p>

              <p>
                <em>Characteristics:</em> A simple construction with
                few components and good accuracy. It is primarily
                suitable for cartridges with moderate power
                (.22 LR, .380 ACP, 9×18 mm).
              </p>

              <p>
                <em>Examples:</em> Makarov pistol (PM), Walther PP/PPK,
                FN Browning M1910.
              </p>
            </article>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  Delayed Blowback
                </strong>
              </p>

              <p>
                The slide is not rigidly locked to the barrel, but
                its opening is mechanically delayed by means of
                friction, rollers, levers or gas pressure. This
                allows the use of more powerful cartridges without
                requiring an excessively heavy slide.
              </p>

              <p>
                <em>Characteristics:</em> Fixed barrel and reduced
                perceived recoil, but a more complex internal
                construction and greater sensitivity to contamination.
              </p>

              <p>
                <em>Examples:</em> Heckler &amp; Koch P7 (gas-delayed
                system), Heckler &amp; Koch P9S (roller-delayed system).
              </p>
            </article>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  Short Recoil with Browning Swinging Link
                </strong>
              </p>

              <p>
                The classic system developed by John Browning. The
                barrel and slide are locked together by locking lugs
                in the upper part of the barrel and initially move
                rearward together for a short distance. At the end
                of this movement, a hinged link beneath the chamber
                pulls the rear of the barrel downward, disengaging
                it from the slide. The barrel stops while the slide
                continues moving rearward.
              </p>

              <p>
                <em>Characteristics:</em> An exceptionally strong
                and proven design for powerful calibres, but it
                requires precise manufacturing and fitting of the link.
              </p>

              <p>
                <em>Examples:</em> Colt M1911, TT-33 (Tokarev).
              </p>
            </article>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  Short Recoil with Browning Cam-Lock / Petter System
                </strong>
              </p>

              <p>
                A modernized version of Browning's system that
                eliminates the movable swinging link. Beneath the
                chamber is an inclined cam slot or shaped surface
                that interacts with a frame-mounted pin, forcing
                the rear of the barrel downward to unlock it.
                In modern pistols, locking is generally achieved
                by the rectangular chamber block engaging directly
                with the ejection port in the slide.
              </p>

              <p>
                <em>Characteristics:</em> The most widespread system
                today — simple, reliable and suitable for mass production.
              </p>

              <p>
                <em>Examples:</em> Browning Hi-Power, Glock 17 / 19 / 26,
                SIG Sauer P226, CZ 75.
              </p>
            </article>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  Short Recoil with Falling Locking Block
                </strong>
              </p>

              <p>
                In this system, the barrel moves straight rearward
                without tilting. Locking between the barrel and slide
                is achieved by a separate component (a locking block)
                beneath the barrel. During rearward movement, a pin
                pushes the block downward, disengaging the slide
                and allowing the barrel to stop.
              </p>

              <p>
                <em>Characteristics:</em> Smooth slide movement and
                reliable cartridge feeding, since the barrel remains
                horizontal throughout the cycle.
              </p>

              <p>
                <em>Examples:</em> Walther P38, Beretta 92FS (M9).
              </p>
            </article>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  Short Recoil with Rotating Barrel
                </strong>
              </p>

              <p>
                Instead of tilting downward, the barrel has helical
                grooves that cause it to rotate around its longitudinal
                axis during recoil (usually by approximately 30–35
                degrees). This rotation disengages the locking lugs
                from the corresponding recesses in the slide.
              </p>

              <p>
                <em>Characteristics:</em> The barrel remains aligned
                along the same axis throughout the cycle, reducing
                recoil and muzzle rise.
              </p>

              <p>
                <em>Examples:</em> Beretta Px4 Storm, Grand Power K100,
                Steyr M1912.
              </p>
            </article>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  Gas-Operated System with Rotating Bolt
                </strong>
              </p>

              <p>
                A system characteristic of automatic rifles such as
                the AR-15/M16, adapted for heavy pistols chambered
                for powerful cartridges. The barrel is completely
                stationary, with a gas port beneath it. A portion
                of the propellant gases is directed to a piston,
                which drives the bolt carrier rearward and rotates
                the multi-lug bolt, unlocking it from the chamber.
              </p>

              <p>
                <em>Characteristics:</em> Allows the use of extremely
                powerful cartridges (.357 Magnum, .44 Magnum, .50 AE)
                with a stationary barrel and reduced perceived recoil.
              </p>

              <p>
                <em>Examples:</em> Desert Eagle, Wildey.
              </p>
            </article>
          </section>

          <section id="pistol-safety-mechanisms">
            <h2>Main Types of Pistol Safety Mechanisms</h2>

            <p>
              Safety mechanisms in firearms are designed to prevent
              accidental discharge during carrying, handling or
              dropping. In firearms engineering, they are divided
              into two main groups — <strong>manual safeties</strong>,
              which require a deliberate action by the shooter, and
              <strong> automatic safeties</strong>, which disengage
              automatically during normal gripping and trigger operation.
            </p>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  1. Manual Safeties
                </strong>
              </p>

              <p>
                <strong className={styles.glockTerm}>
                  Frame- or Slide-Mounted Safety Lever (Thumb Safety)
                </strong>
              </p>

              <p>
                A classic external lever operated by the thumb of
                the shooting hand. Depending on the design, it
                blocks the trigger, sear, hammer or firing pin.
              </p>

              <p>
                <em>Examples:</em> Colt M1911 (frame-mounted),
                Beretta 92FS and Makarov pistol (slide-mounted).
              </p>

              <p>
                <strong className={styles.glockTerm}>
                  Decocking Lever (Decocker)
                </strong>
              </p>

              <p>
                Allows the cocked hammer to be safely lowered to
                its forward position without pulling the trigger
                and without the risk of striking the firing pin.
                On some models, such as the Beretta 92FS or Makarov,
                this function is combined with the manual safety.
                On others, such as the SIG Sauer P226, it is a
                separate lever that does not leave the pistol
                in the safety-on position.
              </p>

              <p>
                <strong className={styles.glockTerm}>
                  Hammer Safety Notch (Half-Cock Notch)
                </strong>
              </p>

              <p>
                A special intermediate notch on the hammer. If
                the hammer slips during cocking or receives a
                strong impact from behind, it engages this notch
                and stops a short distance before reaching the
                firing pin.
              </p>

              <p>
                <em>Examples:</em> TT-33, Colt M1911, Makarov.
              </p>

              <p>
                <strong className={styles.glockTerm}>
                  Sight Safety (Colt M1900)
                </strong>
              </p>

              <p>
                An early and unconventional solution developed
                by John Browning. The rear sight is hinged: when
                pressed downward, it mechanically blocks the
                firing pin and obscures the sighting line,
                providing a visual indication that the pistol
                is in the safe condition. Due to its limited
                practicality, it was removed from subsequent models.
              </p>
            </article>

            <article>
              <p>
                <strong className={styles.glockTerm}>
                  2. Passive / Automatic Safeties
                </strong>
              </p>

              <p>
                <strong className={styles.glockTerm}>
                  Grip Safety
                </strong>
              </p>

              <p>
                A movable lever located at the rear of the grip.
                Unless the pistol is firmly grasped, the lever
                remains extended and mechanically blocks trigger
                movement.
              </p>

              <p>
                <em>Examples:</em> Colt M1911, Springfield Armory
                XD / HS2000.
              </p>

              <p>
                <strong className={styles.glockTerm}>
                  Trigger Safety
                </strong>
              </p>

              <p>
                A small spring-loaded tab incorporated into the
                centre of the trigger itself. It blocks rearward
                trigger movement against the frame until the
                shooter's finger simultaneously presses the tab
                and the trigger straight backward. It helps
                prevent unintended activation caused by lateral
                contact or dropping the pistol.
              </p>

              <p>
                <em>Examples:</em> All Glock models, Walther PDP,
                H&amp;K VP9.
              </p>

              <p>
                <strong className={styles.glockTerm}>
                  Automatic Firing Pin Block (Firing Pin Block)
                </strong>
              </p>

              <p>
                An internal spring-loaded pin in the slide that
                physically blocks the firing pin's path toward
                the primer. It is disengaged only during the
                final stage of trigger movement. It provides
                protection against accidental discharge if
                the pistol is dropped onto a hard surface.
              </p>

              <p>
                <em>Examples:</em> Almost all modern pistols
                (Glock, SIG Sauer, Beretta 92FS, CZ 75B).
              </p>

              <p>
                <strong className={styles.glockTerm}>
                  Magazine Disconnect Safety
                </strong>
              </p>

              <p>
                A mechanism that disconnects the trigger from
                the firing mechanism when the magazine is removed
                from the grip, even if a cartridge remains in
                the chamber.
              </p>

              <p>
                <em>Examples:</em> Browning Hi-Power, Walther P22,
                some Smith &amp; Wesson models.
              </p>

              <p>
                <strong className={styles.glockTerm}>
                  Squeeze Cocker (H&amp;K P7)
                </strong>
              </p>

              <p>
                A unique system in which the front strap of the
                grip serves as a long movable lever. Squeezing
                the grip simultaneously disengages the safety
                and cocks the firing mechanism. Releasing the
                grip immediately returns the pistol to its
                safe condition.
              </p>
            </article>

<section id="pistol-exploded-diagram">
  <h2>Exploded Isometric Diagram of a Pistol</h2>

  <div
    style={{
      width: "100%",
      margin: "30px auto",
      textAlign: "center",
    }}
  >
    <Image
      src="/images/pistols/Aksonometrichen%20EN.JPG"
      alt="Exploded isometric diagram of the SIG Sauer P220"
      width={1152}
      height={864}
      sizes="(max-width: 768px) 100vw, 1100px"
      style={{
        width: "90%",
        height: "auto",
        display: "block",
        margin: "0 auto",
      }}
    />
  </div>

<h3>Construction and Components of the SIG Sauer P220</h3>

<p>
  The presented exploded isometric diagram of the <strong>SIG Sauer P220</strong> illustrates the pistol's construction in detail, showing its individual components and their arrangement. The numbered positions and accompanying legend make it possible to examine both the main structural assemblies and numerous individual parts involved in the operation of its various mechanisms.
</p>

<p>
  Despite the large number of components and the complexity of its internal mechanisms, modern engineering design makes it possible to create highly reliable firearms that are also easy to disassemble, clean, and maintain. This is one of the key principles behind the development of modern pistols – combining a complex mechanical design with practicality and ease of use.
</p>

<p>
  It is important to note that the image is primarily <strong>informational and illustrative in nature</strong>. It shows the firearm disassembled to a much greater extent than is required for routine cleaning and maintenance. For these purposes, standard field stripping, as specified by the manufacturer, is generally sufficient.
</p>

<p>
  The complete disassembly of individual mechanisms and their components is a specialized task that requires technical knowledge, appropriate tools, and experience. Such procedures should be carried out by qualified gunsmiths when necessary for repair, diagnostics, or specialized maintenance.
</p>

</section>

<section id="pistol-safety">
  <h2>Safety in the Use, Carrying, and Storage of Pistols</h2>

  <p>
    A firearm is a mechanical device designed for a specific purpose, but its use requires knowledge, responsibility, and discipline. The risk of accidents largely depends on how the firearm is handled, stored, and controlled. Understanding and following the fundamental safety rules is essential for anyone who owns or handles a firearm.
  </p>

  <article>
    <p>
      <strong className={styles.glockTerm}>
        Basic Rules for Safe Handling
      </strong>
    </p>

    <p>
      There are several fundamental principles that must be followed regardless of the type, model, or design of the pistol:
    </p>

    <p>
      <strong className={styles.glockTerm}>Every firearm must be treated as if it were loaded.</strong> Even when it is believed to be unloaded, it must always be handled with due care, and its condition must be checked safely in accordance with the manufacturer's instructions.
    </p>

    <p>
      <strong className={styles.glockTerm}>Never point the muzzle at another person or an animal.</strong> The firearm must only be pointed in a direction where an unintended discharge would not endanger people or cause unwanted consequences.
    </p>

    <p>
      <strong className={styles.glockTerm}>Keep your finger outside the trigger guard until you have made the decision to fire.</strong> The finger should be placed on the trigger only immediately before firing, once the firearm is already pointed at the intended target.
    </p>

    <p>
      <strong className={styles.glockTerm}>The condition of the firearm must be checked carefully.</strong> It is necessary to determine whether there is ammunition in the magazine and whether a cartridge is present in the chamber. This check must be performed with the muzzle pointed in a safe direction and in accordance with the instructions for the specific model.
    </p>

    <p>
      <strong className={styles.glockTerm}>Jokes, demonstrations, and careless handling of firearms must never be allowed.</strong> Even when believed to be unloaded, a firearm must not be used for demonstrations, pointed at other people, or involved in actions that could be perceived as play.
    </p>

    <p>
      <strong className={styles.glockTerm}>Never handle a firearm after consuming alcohol, narcotics, or intoxicating substances.</strong> These substances can impair judgment, coordination, and the ability to control one's actions.
    </p>
  </article>

  <article>
    <p>
      <strong className={styles.glockTerm}>
        Safety When Carrying and Storing a Firearm
      </strong>
    </p>

    <p>
      When carrying a firearm, both legal requirements and safety rules must be observed. The pistol must be carried in a manner that prevents unauthorized access, accidental dropping, or unintended trigger activation. Using a suitable holster is an important part of safe carry.
    </p>

    <p>
      Storage is an equally important responsibility. Firearms and ammunition must be kept in a secure place, protected from unauthorized access, particularly by children and individuals who are not trained to handle them. Suitable options include lockable metal safes or specialized firearm storage cabinets. Measures must be taken to prevent both theft and accidental access by unauthorized persons.
    </p>
  </article>

  <article>
    <p>
      <strong className={styles.glockTerm}>
        Shooting Range Safety Rules
      </strong>
    </p>

    <p>
      A shooting range is a controlled environment where safety depends on following established rules and the instructions of the instructor or range officer.
    </p>

    <p>The fundamental principles include:</p>

    <p>• Firearms must be pointed only at the designated target and in the direction of the firing area.</p>

    <p>• A firearm may only be drawn, loaded, and used in designated areas and with the permission of the responsible person.</p>

    <p>• Waving a firearm around, pointing it at other shooters, or turning around while holding a firearm is strictly prohibited.</p>

    <p>• Shooters must not leave their firing position or move with a firearm unless this is explicitly part of the exercise and authorized by the instructor.</p>

    <p>• When the command to cease fire is given, all activity must stop immediately. The firearm must be left in the condition and position specified by the instructor.</p>

    <p>• Other participants' firearms must not be touched without their permission and without instructions from the responsible person.</p>

    <p>• Appropriate hearing and eye protection must be worn.</p>

    <p>
      The rules of the specific shooting range always take precedence and must be followed by everyone present.
    </p>
  </article>

  <article>
    <p>
      <strong className={styles.glockTerm}>
        Training and Preparation
      </strong>
    </p>

    <p>
      Understanding the construction of a pistol and reading safety rules provide a good foundation, but they cannot replace practical training. Anyone interested in firearms or intending to own one is encouraged to complete a specialized course in safe firearm handling.
    </p>

    <p>
      Such training introduces participants to the fundamental principles of safety, firearm design, storage rules, and applicable legal requirements. It is useful not only for prospective firearm owners but also for people who wish to expand their general knowledge and gain a better understanding of the responsibility associated with firearm use.
    </p>
  </article>

  <article>
    <p>
      <strong className={styles.glockTerm}>
        Legal Requirements
      </strong>
    </p>

    <p>
      The possession, carrying, storage, and use of firearms are regulated by law. In the Republic of Bulgaria, the primary legal act in this area is the <strong>Weapons, Ammunition, Explosives and Pyrotechnic Articles Act (ЗОБВВПИ)</strong>.
    </p>

    <p>
      Every firearm owner or user must be familiar with the applicable legal requirements and comply with the conditions governing its acquisition, storage, carrying, transportation, and use.
    </p>

    <p>
      Legislation may be amended and supplemented. Therefore, for specific questions, the current text of the law and the relevant secondary legislation should always be consulted.
    </p>

    <p>
      The information provided by GunsAtlas is for educational and informational purposes only and does not constitute legal advice or replace applicable legislation.
    </p>
  </article>

  <p>
    <strong className={styles.glockTerm}>
      Safe firearm handling is not a skill acquired once, but a lifelong habit.
    </strong> It begins with the right attitude toward firearms and is based on consistency, self-control, and respect for the safety of others.
  </p>
</section>


          </section>

      
        </div>
      </main>
    </>
  );
}