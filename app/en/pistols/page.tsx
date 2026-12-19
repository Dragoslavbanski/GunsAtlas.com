import Header from "../../../components/Header";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import TableOfContents from "./components/TableOfContents";
import styles from "./pistols.module.css";
import Image from "next/image";
import TechnicalData from "../../calibers/components/TechnicalData";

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

<section id="borchardt-c93">
  <h2>Borchardt C-93: The Predecessor of the Modern Semi-Automatic Pistol</h2>

  <p>
    <strong>
      The Borchardt C-93 was one of the first mass-produced semi-automatic
      pistols in history. Developed in the late 19th century by German
      engineer Hugo Borchardt, it introduced several design features that
      influenced the development of modern pistols. Although it did not
      achieve major commercial success, the C-93 marked the beginning
      of a new era in the design of small arms.
    </strong>
  </p>

  <div
    style={{
      width: "70%",
      maxWidth: "850px",
      margin: "30px auto",
      textAlign: "center",
    }}
  >
    <Image
      src="/images/pistols/Borchardt%20C-93.png"
      alt="Borchardt C-93 semi-automatic pistol"
      width={1200}
      height={800}
      sizes="(max-width: 768px) 100vw, 850px"
      style={{
        width: "90%",
        height: "auto",
        display: "block",
        margin: "0 auto",
      }}
    />
  </div>

  <article>
    <h3>History of Development</h3>

    <p>
      At the end of the 19th century, the revolver was still the primary
      personal firearm. It was relatively reliable and well established,
      but had one significant disadvantage – its ammunition was housed
      in a cylinder, and reloading after firing all the cartridges
      took time. Meanwhile, the development of smokeless powder and
      new manufacturing technologies created the conditions for an
      entirely different type of firearm: the semi-automatic pistol.
    </p>

    <p>
      One of the engineers working in this field was{" "}
      <strong className={styles.glockTerm}>Hugo Borchardt</strong>,
      a German designer born in 1844. He gained professional experience
      in the firearms industry, including during his time in the
      United States, where he became familiar with the manufacturing
      processes and technical solutions used by American arms companies.
    </p>

    <p>
      After returning to Germany, Borchardt began working with the
      Berlin-based company{" "}
      <strong className={styles.glockTerm}>Ludwig Loewe &amp; Co.</strong>,
      which had considerable experience in the production of firearms
      and machinery. In 1893, he introduced his design – a semi-automatic
      pistol designated the <strong>Borchardt C-93</strong>. The letter C
      is associated with the German word <em>Konstruktion</em>, while
      the number 93 refers to the year of its creation.
    </p>

    <p>
      The project represented a significant technological advance.
      Unlike revolvers, which required a separate manual action to
      prepare the next shot, the C-93 used the energy generated by
      firing to cycle the action automatically and prepare the firearm
      for the next round.
    </p>

    <p>
      Production began at the Ludwig Loewe &amp; Co. factory. Later,
      following the restructuring of the company and the establishment
      of Deutsche Waffen- und Munitionsfabriken (DWM), production
      continued under the new company name. Total production is
      estimated at approximately 3,000 pistols.
    </p>
  </article>

  <article>
    <h3>Construction and Distinctive Features</h3>

    <p>
      The Borchardt C-93 has an unusual design from a modern perspective.
      Its long frame, distinctive mechanism at the rear, and substantial
      grip give it a silhouette that differs considerably from that
      of later semi-automatic pistols.
    </p>

    <p>
      One of its most interesting features is the{" "}
      <strong className={styles.glockTerm}>
        toggle-lock mechanism
      </strong>
      . Its operating principle is similar to that used in Hiram Maxim's
      machine gun. Instead of a conventional sliding bolt, the mechanism
      uses two interconnected arms joined by a pivot. In the locked
      position, they form an almost straight line. During the operating
      cycle, the joint bends, allowing the bolt to move rearward.
    </p>

    <p>
      The pistol operates on the principle of short recoil. During the
      initial phase of the cycle, the barrel and bolt assembly move
      rearward together. The toggle mechanism then unlocks, allowing
      the bolt to continue moving independently. This is how the
      automatic reloading cycle is carried out.
    </p>

    <p>
      Another distinctive feature is the large housing at the rear
      of the firearm. It contains a flat leaf recoil spring, which
      helps return the moving components to their forward position.
      This unusual element contributes to the C-93's characteristic
      external appearance.
    </p>

    <p>
      A particularly important innovation was the{" "}
      <strong className={styles.glockTerm}>
        detachable box magazine housed inside the grip
      </strong>
      , with a capacity of eight cartridges. This design solution
      was significant for the further development of semi-automatic
      pistols. In earlier designs, ammunition was often arranged
      in a cylinder or in other configurations, whereas the C-93
      already incorporated the magazine into the grip – a design
      approach found in the vast majority of modern pistols.
    </p>
  </article>

  <article>
    <h3>The Specially Developed Cartridge – 7.65×25 mm Borchardt</h3>

    <p>
      For his pistol, Borchardt also developed a dedicated cartridge –{" "}
      <a
        href="/en/calibers#7-65x25-borchardt"
        style={{
          color: "#d8b84c",
          textDecoration: "underline",
          textUnderlineOffset: "4px",
        }}
      >
        <strong>7.65×25 mm Borchardt</strong>
      </a>
      . It used smokeless powder and a bottleneck-shaped case, a design
      characteristic of several later pistol cartridges.
    </p>

    <p>
      The introduction of this cartridge was important not only for
      the C-93 itself, but also for the development of pistol ammunition.
      Its design became a starting point for other well-known cartridges,
      including the <strong>7.63×25 mm Mauser</strong> and, later,
      the Soviet <strong>7.62×25 mm Tokarev</strong>.
    </p>

    <p>
      These cartridges share a similar overall design concept, but
      differ in their dimensions and ballistic characteristics.
      Therefore, they should not be considered fully interchangeable.
    </p>
  </article>

  <article>
    <h3>Use and Historical Significance</h3>

    <p>
      Despite its technological innovations, the Borchardt C-93 had
      several shortcomings that limited its practical application.
      With an overall length of approximately 355 mm and a weight
      of around 1.27 kg, it was considerably larger and heavier than
      many later pistols. Its unusual rear profile and the position
      of the recoil mechanism also made it less convenient to carry
      and handle.
    </p>

    <p>
      The pistol was presented to and tested by various military
      organizations, but it was never adopted as a standard-issue
      personal firearm. Nevertheless, it found a limited commercial
      market, including among collectors and enthusiasts interested
      in the new technological developments of the period.
    </p>

    <p>
      The manufacturer offered the C-93 in special sets that could
      include a wooden case, additional magazines, cleaning accessories,
      and a <strong>detachable wooden shoulder stock</strong>.
      When attached, the stock allowed the pistol to be supported
      against the shoulder, improving stability when firing.
      This was an interesting feature for its time and demonstrated
      the designers' efforts to expand the practical applications
      of this new type of firearm.
    </p>
  </article>

  <article>
    <h3>The Connection with the Luger Parabellum</h3>

    <p>
      One of the most significant legacies of the Borchardt C-93
      was its influence on the development of the{" "}
      <strong>Luger Parabellum</strong>, also known as the P08.
    </p>

    <p>
      Georg Luger, who also worked with DWM, undertook the task
      of refining the design. He retained the basic toggle-lock
      principle but redesigned numerous components to create
      a more compact and user-friendly pistol.
    </p>

    <p>
      One of the most noticeable changes was the relocation of
      the recoil mechanism into the grip, which made it possible
      to eliminate the large rear housing characteristic of the C-93.
      The overall proportions, ergonomics, and arrangement of
      individual components were also modified.
    </p>

    <p>
      The result was the Luger Parabellum – a pistol that would
      eventually become one of the most recognizable models
      in the history of firearms.
    </p>
  </article>

  <article>
    <h3>Interesting Fact</h3>

    <p>
      Although the Borchardt C-93 and the Luger Parabellum share
      a similar toggle-lock operating principle, the two pistols
      look remarkably different. This is a good example of the
      role of engineering design: retaining a proven mechanical
      principle while changing the arrangement of components
      and the overall construction can lead to an entirely new
      generation of products.
    </p>
  </article>

  <article>
    <TechnicalData
      title="Borchardt C-93"
      language="en"
      data={[
        ["Manufacturer", "Ludwig Loewe & Co. / DWM"],
        ["Designer", "Hugo Borchardt"],
        ["Year of introduction", "1893"],
        ["Production period", "approximately 1893–1899"],
        ["Country", "German Empire"],
        ["Type", "Semi-automatic pistol"],
        ["Cartridge", "7.65×25 mm Borchardt"],
        ["Operating principle", "Short recoil"],
        ["Locking system", "Toggle-lock mechanism"],
        ["Magazine capacity", "8 rounds"],
        ["Barrel length", "approximately 190 mm"],
        ["Overall length", "approximately 355 mm"],
        ["Weight", "approximately 1.27 kg"],
      ]}
    />
  </article>
</section>
<section id="mauser-c96">
  <h2>Mauser C96 (“Broomhandle”): The Pistol That Became a Legend</h2>

  <p>
    <strong>
      The Mauser C96 is one of the most recognizable semi-automatic pistols
      in history. Developed in Germany in the late 19th century, it is
      distinguished by its unusual design, magazine positioned ahead of the
      trigger guard, and characteristic grip resembling a broom handle.
      The combination of a high magazine capacity for its time, a powerful
      cartridge, and the option of attaching a wooden shoulder stock made it
      one of the most distinctive firearms of its era. From military
      campaigns in Africa and Europe to revolutions in China and Russia,
      the C96 left a lasting mark on the military and cultural history
      of the 20th century.
    </strong>
  </p>

  <div
    style={{
      width: "70%",
      maxWidth: "850px",
      margin: "30px auto",
      textAlign: "center",
    }}
  >
    <Image
      src="/images/pistols/Mauser%20C96.png"
      alt="Mauser C96 semi-automatic pistol"
      width={1200}
      height={800}
      sizes="(max-width: 768px) 100vw, 850px"
      style={{
        width: "90%",
        height: "auto",
        display: "block",
        margin: "0 auto",
      }}
    />
  </div>

  <article>
    <h3>Development and Origins</h3>

    <p>
      In the late 19th century, semi-automatic pistols were still a relatively
      new and rapidly evolving category of firearms. Following the appearance
      of the Borchardt C-93 in 1893, firearms designers began looking for ways
      to develop more compact, convenient, and practical designs.
    </p>

    <p>
      It was during this period that the German arms manufacturer{" "}
      <strong className={styles.glockTerm}>Waffenfabrik Mauser</strong>,
      located in Oberndorf am Neckar, began developing a new pistol that
      would later become known as the Mauser C96.
    </p>

    <p>
      The initial design work was carried out by the three Feederle brothers,{" "}
      <strong className={styles.glockTerm}>
        Fidel, Friedrich, and Josef Feederle
      </strong>
      , who worked for the company. They played an active role in developing
      the original design, which was subsequently refined and patented by the
      renowned German firearms designer{" "}
      <strong className={styles.glockTerm}>Paul Mauser</strong>.
    </p>

    <p>
      The patent application for the design was filed on December 11, 1895.
      The following year, the pistol was prepared for mass production and
      commercial release. The designation C96 derives from the German word{" "}
      <em>Construction</em> and the year 1896.
    </p>

    <p>
      The new model represented a significant step in the development of
      semi-automatic pistols. Instead of a detachable magazine housed in the
      grip, as seen in many later designs, Mauser used a fixed magazine
      positioned ahead of the trigger guard. This arrangement gave the
      firearm its distinctive silhouette and set it apart from most
      contemporary models.
    </p>
  </article>

  <article>
    <h3>Design and Distinctive Features</h3>

    <p>
      The Mauser C96 has an unusual and easily recognizable design. Its long
      barrel, massive upper assembly, and narrow grip give it an appearance
      that has remained firmly embedded in the minds of generations of
      firearms enthusiasts.
    </p>

    <p>
      One of its most characteristic features is the{" "}
      <strong className={styles.glockTerm}>fixed box magazine</strong>,
      positioned ahead of the trigger guard. The most common versions
      typically held 10 rounds, although models with 6- and 20-round
      magazines were also produced. Unlike designs with detachable
      magazines, the C96 is loaded from the top using a special{" "}
      <em>stripper clip</em>.
    </p>

    <p>
      The grip is another distinctive feature of the model. It is relatively
      narrow and rounded, with wooden grip panels featuring characteristic
      horizontal grooves. Its shape resembles a broom handle, giving rise
      to the popular English nickname{" "}
      <strong className={styles.glockTerm}>“Broomhandle”</strong>. In China,
      the pistol also became known as the “Box Cannon,” a name referring
      to the distinctive box-shaped receiver and magazine housing.
    </p>

    <p>
      One of the most interesting design features is the ability to attach
      a wooden shoulder stock to the rear of the grip. The stock is shaped
      to double as a holster, allowing the pistol to be carried inside it.
      When attached to the firearm, it provides shoulder support and allows
      the pistol to be used in a configuration resembling a compact carbine.
    </p>

    <p>
      The C96 operates using a{" "}
      <strong className={styles.glockTerm}>short-recoil system</strong>,
      with locking provided by a movable locking block. When fired, the
      barrel and bolt initially move rearward together. The locking
      mechanism then releases the bolt, allowing the firearm to complete
      its automatic cycling process.
    </p>
  </article>

  <article>
    <h3>The 7.63×25 mm Mauser Cartridge</h3>

    <p>
      The primary cartridge for the C96 is the{" "}
      <a
        href="/en/calibers#7-63x25-mauser"
        style={{
          color: "#d8b84c",
          textDecoration: "underline",
          textUnderlineOffset: "4px",
        }}
      >
        <strong>7.63×25 mm Mauser</strong>
      </a>
      {" "}– a bottlenecked cartridge case loaded with smokeless powder,
      developed from the earlier 7.65×25 mm Borchardt.
    </p>

    <p>
      It was distinguished by its high muzzle velocity for a pistol
      cartridge of the late 19th century. Depending on the specific
      cartridge and barrel length, bullet velocity could reach
      approximately 420–440 m/s.
    </p>

    <p>
      The combination of a relatively light bullet and high velocity gave
      the C96 ballistic characteristics that set it apart from many
      revolvers and pistols of the period. This was one of the reasons
      the model was favored by some military and civilian users.
    </p>

    <p>
      Over time, other C96 variants were introduced, chambered for different
      cartridges. One particularly well-known version was chambered in{" "}
      <strong>9×19 mm Parabellum</strong> and produced for the needs of
      the German Army during the First World War.
    </p>
  </article>

  <article>
    <h3>Military Use and International Distribution</h3>

    <p>
      Although the German Army did not adopt the C96 as its standard
      service pistol, the model saw use in a number of countries and
      military organizations. Its appeal was largely due to its magazine
      capacity, relatively high bullet velocity, and the option of using
      it with an attached shoulder stock.
    </p>

    <p>
      The pistol was purchased and used by various military organizations,
      including those of the{" "}
      <strong className={styles.glockTerm}>Ottoman Empire</strong>,{" "}
      <strong className={styles.glockTerm}>Italy</strong>, and{" "}
      <strong className={styles.glockTerm}>China</strong>. It also found
      its way into the hands of British officers, some of whom preferred
      to purchase such firearms privately.
    </p>

    <p>
      One of its most famous owners was{" "}
      <strong className={styles.glockTerm}>Winston Churchill</strong>.
      In 1898, during the Battle of Omdurman in Sudan, the young Churchill
      carried a privately purchased Mauser C96 while serving in the
      British Army. He later described his participation in the conflict
      in his book <em>The River War</em>. His story helped raise the
      pistol's profile among the British public.
    </p>

    <p>
      The C96 achieved particularly widespread popularity in China. There,
      it became one of the most popular personal firearms during the first
      half of the 20th century. German and Spanish models were imported
      into the country, while numerous local copies also emerged,
      manufactured in various workshops and factories.
    </p>

    <p>
      Some Chinese variants featured significant design modifications.
      These included models chambered in <strong>.45 ACP</strong>, as well
      as automatic versions inspired by later Mauser designs.
    </p>
  </article>

  <article>
    <h3>“Red 9” – The Special Version for the German Army</h3>

    <p>
      During the First World War, the German Army needed additional pistols,
      as production of the standard{" "}
      <strong className={styles.glockTerm}>Luger P08</strong> was unable
      to fully meet demand.
    </p>

    <p>
      During this period, Mauser produced approximately 150,000 C96 pistols
      chambered in <strong>9×19 mm Parabellum</strong>. This version became
      known as the{" "}
      <strong className={styles.glockTerm}>“Red 9”</strong> because of the
      large red numeral 9 stamped onto the wooden grip panels.
    </p>

    <p>
      The marking served a practical purpose – distinguishing pistols
      chambered for the 9 mm cartridge from standard models chambered
      in <strong>7.63×25 mm Mauser</strong>. This was particularly
      important to prevent confusion when using and supplying different
      types of ammunition.
    </p>

    <p>
      Today, the <strong className={styles.glockTerm}>Red 9</strong> is
      one of the most recognizable and sought-after historical C96
      variants among collectors.
    </p>
  </article>

  <article>
    <h3>Later Variants – Schnellfeuer and M712</h3>

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "30px",
        flexWrap: "wrap",
        margin: "30px auto",
        width: "100%",
      }}
    >
      <div style={{ width: "48%", textAlign: "center" }}>
        <Image
          src="/images/pistols/Mauser%20M712%20R.jpg"
          alt="Mauser M712 Schnellfeuer"
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, 500px"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
        />
      </div>

      <div style={{ width: "48%", textAlign: "center" }}>
        <Image
          src="/images/pistols/Mauser%20M712%20L.jpg"
          alt="Mauser M712 with extended magazine"
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, 500px"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
        />
        <p style={{ marginTop: "10px", fontStyle: "italic" }}>
          Version with extended magazine
        </p>
      </div>
    </div>

    <p>
      The development of the design did not end with the classic
      semi-automatic models. During the 1930s, variants capable of
      automatic fire appeared, among which the{" "}
      <strong className={styles.glockTerm}>Mauser Model 712 Schnellfeuer</strong>
      became particularly well known.
    </p>

    <p>
      Unlike the early C96 models, these versions featured a detachable
      magazine and a selector switch for choosing the firing mode.
      They could operate in both semi-automatic and fully automatic modes.
    </p>

    <p>
      These versions were developed during a period of growing interest
      in compact automatic pistols. A significant number found a market
      in China, where such firearms were used by various military
      formations and armed groups.
    </p>
  </article>

  <article>
    <h3>Mauser C96 in Film and Popular Culture</h3>

    <p>
      The unusual appearance of the C96 made it one of the most
      recognizable firearms in popular culture.
    </p>

    <p>
      One of the best-known examples is the science-fiction franchise{" "}
      <strong className={styles.glockTerm}>Star Wars</strong>. The DL-44
      blaster used by Han Solo was based on an actual Mauser C96, which
      was modified with various decorative and optical components.
    </p>

    <p>
      In this way, a pistol designed in the late 19th century found a
      new life on screen and became part of one of the most recognizable
      fictional universes in film history.
    </p>
  </article>

  <article>
    <h3>Interesting Fact</h3>

    <p>
      Although the rear sight on some C96 versions is graduated up to
      1,000 meters, this does not mean that the pistol was intended for
      effective shooting at such distances. The scale reflects, rather,
      the ambitions of its designers and the characteristics of the
      period. The wooden shoulder stock provides a more stable support
      and allows more precise use of the firearm at longer distances,
      but its actual capabilities remain considerably more limited
      than the maximum range indicated on the sight.
    </p>
  </article>

  <TechnicalData
    title="Mauser C96"
    data={[
      ["Manufacturer", "Waffenfabrik Mauser"],
      ["Designers", "The Feederle brothers and Paul Mauser"],
      ["Year of design", "1895–1896"],
      ["Production period", "1896–1937 (main production models and later variants)"],
      ["Country", "German Empire"],
      ["Type", "Semi-automatic pistol"],
      ["Primary cartridge", "7.63×25 mm Mauser"],
      ["Operating principle", "Short recoil"],
      ["Locking system", "Movable locking block"],
      ["Magazine capacity", "10 rounds (6- and 20-round variants also existed)"],
      ["Barrel length", "Approximately 140 mm"],
      ["Overall length", "Approximately 296 mm"],
      ["Weight", "Approximately 1.25 kg"],
    ]}
  />
</section>

          </section>

      
        </div>
      </main>
    </>
  );
}