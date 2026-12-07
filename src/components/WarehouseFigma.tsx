import { ArrowRight, Barcode, PackageCheck, Truck } from "lucide-react";
import { useState } from "react";
import type React from "react";
import "../warehouse-utilities.css";
import "./WarehouseFigma.css";

const assetPathPrefix = "/assets/warehouse-case-study";
const imgImageNivethUx = `${assetPathPrefix}/31352.png`;
const imgImage01InstantReplenishmentScan = `${assetPathPrefix}/b5f41.png`;
const imgImage01ScanMaterialLabel = `${assetPathPrefix}/89212.png`;
const imgImage02PrintProgress = `${assetPathPrefix}/06b39.png`;
const imgImage03LabelVerification = `${assetPathPrefix}/9fc30.png`;
const imgImage04SerialCollision = `${assetPathPrefix}/7f55c.png`;
const imgImage02EmptySuccess = `${assetPathPrefix}/d1c0a.png`;
const imgImage03WrongLineException = `${assetPathPrefix}/1147c.png`;
const imgImage01HighSpeedLoading = `${assetPathPrefix}/8738e.png`;
const imgImage02VerifyShipment = `${assetPathPrefix}/c3c25.png`;
const imgImage03HoldToCloseAction = `${assetPathPrefix}/0161e.png`;
const imgImage04RouteGuardBlock = `${assetPathPrefix}/6918f.png`;
const imgFigmaVariableCollections = `${assetPathPrefix}/2f416.png`;
const imgClientFeedbackEmail = `${assetPathPrefix}/5a249.png`;
const imgImage = `${assetPathPrefix}/244fe.png`;
const imgImage1 = `${assetPathPrefix}/13e56.png`;
const imgImage2 = `${assetPathPrefix}/fffc8.png`;
const imgImage3 = `${assetPathPrefix}/fd15c.png`;
const imgIcon = `${assetPathPrefix}/a7686.svg`;
const imgIcon1 = `${assetPathPrefix}/94078.svg`;

const warehouseMetadata = [
  ["Design scope", "8", "Operational workflows"],
  ["Team deployment", "3", "Pilot plants"],
  ["Platform", "Zebra", "TC52 / TC57"],
];

const warehouseHeroScreens = [
  { label: "Inventory preparation", image: imgImage03LabelVerification },
  { label: "Production replenishment", image: imgImage01InstantReplenishmentScan },
  { label: "Outbound dispatch", image: imgImage02VerifyShipment },
];

type WorkflowScreen = {
  image: string;
  label: string;
  state?: string;
};

const preserialScreens: WorkflowScreen[] = [
  { image: imgImage01ScanMaterialLabel, label: "Scan material identifier" },
  { image: imgImage02PrintProgress, label: "Generate and print labels" },
  { image: imgImage03LabelVerification, label: "Verify printed labels" },
  { image: imgImage04SerialCollision, label: "Handle serial conflicts" },
];

const kanbanScreens: WorkflowScreen[] = [
  { image: imgImage01InstantReplenishmentScan, label: "Scan Kanban card", state: "Scan" },
  { image: imgImage02EmptySuccess, label: "Receive replenishment confirmation", state: "Success" },
  { image: imgImage03WrongLineException, label: "Resolve work-centre mismatch", state: "Conflict" },
];

const closeTruckScreens: WorkflowScreen[] = [
  { image: imgImage01HighSpeedLoading, label: "Scan and load pallets" },
  { image: imgImage02VerifyShipment, label: "Review shipment progress" },
  { image: imgImage03HoldToCloseAction, label: "Hold to confirm closure" },
  { image: imgImage04RouteGuardBlock, label: "Resolve incorrect dock assignments" },
];

function WorkflowScreenGallery({
  screens,
  onPreview,
}: {
  screens: WorkflowScreen[];
  onPreview: (image: string) => void;
}) {
  return (
    <div className="workflow-screen-gallery">
      {screens.map(({ image, label, state }) => (
        <figure key={image}>
          <button
            className="workflow-scanner__device"
            type="button"
            aria-label={`Enlarge screen: ${label}`}
            onClick={() => onPreview(image)}
          >
            <span className="workflow-scanner__bezel" aria-hidden="true" />
            <img src={image} alt="" />
          </button>
          <figcaption>
            {state && <strong>{state}</strong>}
            {label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function WarehouseFigma() {
  const [preview, setPreview] = useState<string | null>(null);

  const handlePageClick = (event: React.MouseEvent<HTMLElement>) => {
    const image = (event.target as HTMLElement).closest<HTMLImageElement>("img");
    if (image && image.src.includes("/assets/warehouse-case-study/")) {
      setPreview(image.src);
    }
  };

  return (
    <main
      onClick={handlePageClick}
      className="case-study bg-[#f8fafc] content-stretch flex flex-col items-start relative size-full"
      data-node-id="233:3534"
      data-name="Warehouse & Inventory UX Case Study | NivethUX"
    >
      <div
        className="bg-[#f8fafb] content-stretch flex flex-col items-start min-h-[861px] relative shrink-0 w-full"
        data-node-id="233:3535"
        data-name="Body"
      >
        <div
          className="bg-white border-[#f1f5f9] border-b border-solid content-stretch flex flex-col items-start relative shrink-0 w-full"
          data-node-id="233:3536"
          data-name="Header"
        >
          <div
            className="content-stretch flex flex-col items-center relative shrink-0 w-full"
            data-node-id="233:3537"
            data-name="Container:margin"
          >
            <div
              className="content-stretch flex h-[80px] items-center justify-between max-w-[1280px] px-[80px] relative shrink-0 w-[1280px]"
              data-node-id="233:3538"
              data-name="Container"
            >
              <div
                className="content-stretch flex items-center relative shrink-0"
                data-node-id="233:3539"
                data-name="Link"
              >
                <div
                  className="h-[31.109px] relative shrink-0 w-[168px]"
                  data-node-id="233:3540"
                  data-name="Image (NivethUX)"
                >
                  <img
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                    src={imgImageNivethUx}
                  />
                </div>
              </div>
              <div
                className="content-stretch flex gap-[24px] items-center relative shrink-0"
                data-node-id="233:3541"
                data-name="Navigation - Main Navigation"
              >
                <div
                  className="content-stretch flex flex-col items-start relative shrink-0"
                  data-node-id="233:3542"
                  data-name="List Item"
                >
                  <p
                    className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[21px] relative shrink-0 text-[#475569] text-[14px] whitespace-nowrap"
                    data-node-id="233:3543"
                  >
                    Home
                  </p>
                </div>
                <div
                  className="content-stretch flex flex-col items-start relative shrink-0"
                  data-node-id="233:3544"
                  data-name="List Item"
                >
                  <p
                    className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[21px] relative shrink-0 text-[#475569] text-[14px] whitespace-nowrap"
                    data-node-id="233:3545"
                  >
                    About Me
                  </p>
                </div>
                <div
                  className="content-stretch flex flex-col items-start relative shrink-0"
                  data-node-id="233:3546"
                  data-name="List Item"
                >
                  <p
                    className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[21px] relative shrink-0 text-[#475569] text-[14px] whitespace-nowrap"
                    data-node-id="233:3547"
                  >
                    Work
                  </p>
                </div>
                <div
                  className="content-stretch flex flex-col items-start relative shrink-0"
                  data-node-id="233:3548"
                  data-name="List Item"
                >
                  <p
                    className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[21px] relative shrink-0 text-[#475569] text-[14px] whitespace-nowrap"
                    data-node-id="233:3549"
                  >
                    Contact
                  </p>
                </div>
              </div>
              <div
                className="content-stretch flex gap-[12px] items-center relative shrink-0"
                data-node-id="233:3550"
                data-name="Container"
              >
                <div
                  className="bg-[#f1f5f9] border border-[#e2e8f0] border-solid content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[42px]"
                  data-node-id="233:3551"
                  data-name="Button - Switch to dark mode"
                >
                  <div
                    className="relative shrink-0 size-[18px]"
                    data-node-id="233:3552"
                    data-name="Icon"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgIcon}
                    />
                  </div>
                </div>
                <div
                  className="bg-[#008272] content-stretch drop-shadow-[0px_2px_4px_rgba(0,130,114,0.2)] flex gap-[8px] items-center px-[18px] py-[10px] relative rounded-[6px] shrink-0"
                  data-node-id="233:3554"
                  data-name="Link"
                >
                  <div
                    className="relative shrink-0 size-[16px]"
                    data-node-id="233:3555"
                    data-name="Icon"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgIcon1}
                    />
                  </div>
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0"
                    data-node-id="233:3559"
                    data-name="Text"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[21px] relative shrink-0 text-[14px] text-white whitespace-nowrap"
                      data-node-id="233:3560"
                    >
                      Download Resume
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full"
          data-node-id="233:3561"
          data-name="Main Content"
        >
          <div
            className="bg-white content-stretch flex flex-col items-center relative shrink-0 w-full"
            data-node-id="233:3562"
            data-name="Section"
          >
            <div
              className="content-stretch flex flex-col items-start pt-[80px] relative shrink-0 w-[1120px]"
              data-node-id="233:3563"
              data-name="Container"
            >
              <div
                className="content-stretch flex flex-col h-[112px] items-start max-w-[1120px] pt-[55px] relative shrink-0 w-[1120px]"
                data-node-id="233:3564"
                data-name="Heading 1"
              >
                <p
                  className="[word-break:break-word] font-['Geist:ExtraBold'] font-extrabold leading-[56.16px] relative shrink-0 text-[#0f172a] text-[48px] tracking-[-1.536px] whitespace-nowrap"
                  data-node-id="233:3565"
                >{`Warehouse Management & Operations`}</p>
              </div>
              <div
                className="content-stretch flex flex-col items-start max-w-[1120px] pt-[20px] relative shrink-0 w-[1120px]"
                data-node-id="233:3566"
                data-name="Paragraph"
              >
                <p
                  className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[28px] relative shrink-0 text-[#475569] text-[18px] w-[1120px]"
                  data-node-id="233:3567"
                >
                  Designing scan-driven experiences for inventory preparation, production replenishment and outbound dispatch on industrial handheld devices.
                </p>
              </div>
              <dl className="warehouse-hero__metadata">
                {warehouseMetadata.map(([label, value, detail]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd><strong>{value}</strong>{detail}</dd>
                  </div>
                ))}
              </dl>
              <p className="warehouse-hero__role">UX Designer · Enterprise client project</p>
              <div className="warehouse-hero__screens">
                {warehouseHeroScreens.map(({ label, image }) => (
                  <figure key={label}>
                    <button
                      className="workflow-scanner__device"
                      type="button"
                      aria-label={`Enlarge ${label.toLowerCase()} screen`}
                      onClick={() => setPreview(image)}
                    >
                      <span className="workflow-scanner__bezel" aria-hidden="true" />
                      <img src={image} alt="" />
                    </button>
                    <figcaption>{label}</figcaption>
                  </figure>
                ))}
              </div>
              <div
                className="bg-[#e2e8f0] h-px relative shrink-0 w-full"
                data-node-id="233:3604"
                data-name="Container"
              />
            </div>
          </div>
          <section className="warehouse-project-context bg-white" aria-labelledby="warehouse-context-title">
            <div className="warehouse-project-context__inner w-[1120px]">
              <div className="warehouse-project-context__panel">
                <h2 id="warehouse-context-title">Designing within an established product.</h2>
                <p>
                  I joined an ongoing warehouse management project and took assigned operational
                  interfaces from requirements through implementation.
                </p>
                <div className="warehouse-project-context__groups">
                  <div>
                    <h3>What I inherited</h3>
                    <ul>
                      <li>Documented requirements</li>
                      <li>Established workflows</li>
                      <li>Existing design system</li>
                    </ul>
                  </div>
                  <div>
                    <h3>What I contributed</h3>
                    <ul>
                      <li>8 operational workflows</li>
                      <li>Interaction &amp; validation states</li>
                      <li>Design system extensions</li>
                      <li>Implementation support</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="warehouse-lifecycle bg-white" aria-labelledby="warehouse-lifecycle-title">
            <div className="warehouse-lifecycle__inner w-[1120px]">
              <h2 id="warehouse-lifecycle-title">The material lifecycle</h2>
              <p>
                Of the eight workflows I designed, these three show how materials move from
                inventory preparation through production replenishment to outbound dispatch.
              </p>
              <ol className="warehouse-lifecycle__stages">
                <li>
                  <Barcode aria-hidden="true" />
                  <h3>Prepare</h3>
                  <p>Preserial Stock Creation</p>
                  <p>Inventory identity</p>
                  <ArrowRight className="warehouse-lifecycle__arrow" aria-hidden="true" />
                </li>
                <li>
                  <PackageCheck aria-hidden="true" />
                  <h3>Replenish</h3>
                  <p>Kanban Classic</p>
                  <p>Production supply</p>
                  <ArrowRight className="warehouse-lifecycle__arrow" aria-hidden="true" />
                </li>
                <li>
                  <Truck aria-hidden="true" />
                  <h3>Dispatch</h3>
                  <p>Close Truck</p>
                  <p>Shipment closure</p>
                </li>
              </ol>
            </div>
          </section>
          <section className="warehouse-story bg-white" aria-labelledby="preserial-story-title">
            <div className="warehouse-story__inner w-[1120px]">
              <header>
                <p className="warehouse-story__name">01 / Preserial Stock Creation</p>
                <h2 id="preserial-story-title">A printed label still needs verification.</h2>
              </header>
              <div className="warehouse-story__copy">
                <p>
                  Operators generate and print labels in batches. Each physical label still has to
                  scan successfully and match the right component. I separated printing from
                  verification so operators could see how many labels they had verified and which
                  serials still needed attention.
                </p>
              </div>
              <WorkflowScreenGallery screens={preserialScreens} onPreview={setPreview} />
              <aside className="warehouse-story__note">
                <h3>When two labels share a serial</h3>
                <p>The interface surfaces the conflict before the operator completes the batch.</p>
              </aside>
            </div>
          </section>
          <section className="warehouse-story bg-white" aria-labelledby="kanban-story-title">
            <div className="warehouse-story__inner w-[1120px]">
              <header>
                <p className="warehouse-story__name">02 / Kanban Classic</p>
                <h2 id="kanban-story-title">A successful scan isn't always a valid operation.</h2>
              </header>
              <div className="warehouse-story__copy">
                <p>
                  Production operators scan Kanban cards to request material replenishment. What made
                  this workflow interesting was that the scanner could successfully read a card even
                  when it belonged to another work centre.
                </p>
                <p>
                  I had to consider not only whether the device could recognise a barcode, but whether
                  that barcode was valid within the context of the operation.
                </p>
              </div>
              <WorkflowScreenGallery screens={kanbanScreens} onPreview={setPreview} />
              <div className="warehouse-story__kanban">
                <div className="warehouse-story__copy">
                  <h3>Feedback beyond the screen</h3>
                  <p>
                    The Zebra TC52 / TC57 confirms barcode capture with a beep, vibration and an
                    LED indicator. Operators can tell the scan registered without looking at the
                    display.
                  </p>
                </div>
                <aside className="warehouse-story__note">
                  <h3>When a card belongs to another work centre</h3>
                  <p>
                    The app shows the expected and scanned assignments side by side so operators
                    can see the mismatch and follow the recovery steps.
                  </p>
                </aside>
              </div>
            </div>
          </section>
          <section className="warehouse-story bg-white" aria-labelledby="close-truck-story-title">
            <div className="warehouse-story__inner w-[1120px]">
              <header>
                <p className="warehouse-story__name">03 / Close Truck</p>
                <h2 id="close-truck-story-title">When slowing down is intentional.</h2>
              </header>
              <div className="warehouse-story__copy">
                <p>
                  Dock coordinators scan pallets repeatedly as they load a shipment. I kept that
                  sequence quick and used a press-and-hold confirmation for the moment they close
                  the truck. Operators can review loading progress before making that final decision.
                </p>
              </div>
              <WorkflowScreenGallery screens={closeTruckScreens} onPreview={setPreview} />
              <aside className="warehouse-story__note">
                <h3>When a pallet belongs at another dock</h3>
                <p>
                  The app shows the assigned and current docks, stops the incorrect operation and
                  tells the operator how to proceed.
                </p>
              </aside>
            </div>
          </section>
          <section className="warehouse-story bg-white" aria-labelledby="additional-workflows-title">
            <div className="warehouse-story__inner w-[1120px]">
              <header>
                <h2 id="additional-workflows-title">Beyond the featured workflows</h2>
                <p className="warehouse-story__copy">Eight workflows within one operational system.</p>
              </header>
              <dl className="warehouse-additional-workflows">
                <div>
                  <dt>Component Reintro</dt>
                  <dd>Returning components to usable inventory.</dd>
                </div>
                <div>
                  <dt>Move to Warehouse</dt>
                  <dd>Relocating materials into warehouse storage.</dd>
                </div>
                <div>
                  <dt>Close the Picking</dt>
                  <dd>Verifying and completing picking operations.</dd>
                </div>
                <div>
                  <dt>Transfer Picking</dt>
                  <dd>Managing material transfers between stations.</dd>
                </div>
                <div>
                  <dt>Quick Move</dt>
                  <dd>Supporting scan-driven inventory relocation.</dd>
                </div>
              </dl>
            </div>
          </section>
          <div
            className="bg-white content-stretch flex flex-col items-center overflow-clip relative shrink-0 w-[1512px]"
            data-node-id="233:4169"
            data-name="Extending the design system with variables and tokens"
          >
            <div
              className="content-stretch flex flex-col gap-[24px] items-start overflow-clip pt-[32px] relative shrink-0 w-[1120px]"
              data-node-id="233:4170"
              data-name="06 — Extending the design system with variables and tokens — reading column"
            >
              <div
                className="bg-[#e2e8f0] h-px relative shrink-0 w-[1120px]"
                data-node-id="233:4171"
                data-name="Section divider"
              />
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-[1120px]"
                data-node-id="233:4172"
                data-name="Design-system introduction"
              >
                <div
                  className="content-stretch flex font-['Geist:SemiBold'] font-[650] gap-[14px] items-start leading-[42px] overflow-clip relative shrink-0 text-[32px] tracking-[-0.64px] w-[1120px]"
                  data-node-id="233:4173"
                  data-name="Section heading"
                >
                  <p
                    className="relative shrink-0 text-[#0f172a] w-full"
                    data-node-id="233:4175"
                  >
                    Extending the design system
                  </p>
                </div>
                <p
                  className="font-['Geist:SemiBold'] font-semibold leading-[24px] min-w-full relative shrink-0 text-[#475569] text-[17px] w-[min-content]"
                  data-node-id="233:4176"
                >
                  From individual styles to reusable design values.
                </p>
                <p
                  className="font-['Geist:Regular'] font-normal leading-[23px] min-w-full relative shrink-0 text-[#475569] text-[15px] w-[min-content]"
                  data-node-id="233:4177"
                >
                  The project had an established design system, but shared visual properties weren't organised through Figma variables.
                </p>
                <p
                  className="font-['Geist:Regular'] font-normal leading-[23px] min-w-full relative shrink-0 text-[#475569] text-[15px] w-[min-content]"
                  data-node-id="233:4179"
                >
                  I introduced reusable variables and tokens for colour, spacing, typography, corner radius and effects, allowing shared design values to be managed centrally without changing the existing visual language.
                </p>
                <figure className="warehouse-evidence warehouse-evidence--wide">
                  <button
                    type="button"
                    aria-label="Enlarge Figma variable collections"
                    onClick={() => setPreview(imgFigmaVariableCollections)}
                  >
                    <img
                      src={imgFigmaVariableCollections}
                      alt="Figma Variables panel showing the Primitives and Tokens collections, with Light and Dark values for surface, text and border tokens."
                    />
                  </button>
                  <figcaption>
                    <strong>Figma variable collections</strong>
                    The Tokens collection groups semantic names such as bg-primary, text-primary
                    and border, with separate values for Light and Dark modes.
                  </figcaption>
                </figure>
                <figure className="warehouse-evidence">
                  <figcaption>
                    <strong>One component in two modes</strong>
                    This illustrative scan confirmation uses the <code>bg-primary</code> and <code>text-primary</code>
                    values shown in the Figma collection above.
                  </figcaption>
                  <div className="warehouse-token-example">
                    <div>
                      <h3>Light mode</h3>
                      <p><code>bg-primary</code> · Slate/50</p>
                      <p><code>text-primary</code> · Slate/900</p>
                      <div className="warehouse-token-example__preview" data-mode="light">
                        <strong>Barcode captured</strong>
                        <span>Checking work centre assignment…</span>
                      </div>
                    </div>
                    <div>
                      <h3>Dark mode</h3>
                      <p><code>bg-primary</code> · Slate/950</p>
                      <p><code>text-primary</code> · Slate/50</p>
                      <div className="warehouse-token-example__preview" data-mode="dark">
                        <strong>Barcode captured</strong>
                        <span>Checking work centre assignment…</span>
                      </div>
                    </div>
                  </div>
                </figure>
              </div>
            </div>
          </div>
          <div
            className="bg-white content-stretch flex flex-col items-center overflow-clip relative shrink-0 w-[1512px]"
            data-node-id="233:4219"
            data-name="Collaboration and implementation"
          >
            <div
              className="content-stretch flex flex-col gap-[24px] items-start overflow-clip py-[32px] relative shrink-0 w-[1120px]"
              data-node-id="233:4220"
              data-name="07 — Collaboration and implementation — reading column"
            >
              <div
                className="bg-[#e2e8f0] h-px relative shrink-0 w-[1120px]"
                data-node-id="233:4221"
                data-name="Section divider"
              />
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-[1120px]"
                data-node-id="233:4222"
                data-name="Section introduction"
              >
                <h2 className="font-['Geist:SemiBold'] font-[650] leading-[42px] text-[32px] tracking-[-0.64px] text-[#0f172a]">
                  From Figma to the warehouse floor.
                </h2>
                <p className="font-['Geist:Regular'] leading-[23px] text-[15px] text-[#475569]">
                  I worked directly with client stakeholders to clarify operational requirements and with developers to define scanning behaviour, validation states and recovery paths.
                </p>
                <p className="font-['Geist:Regular'] leading-[23px] text-[15px] text-[#475569]">
                  The interfaces were subsequently implemented in the client's warehouse management application.
                </p>
                <figure className="warehouse-evidence warehouse-evidence--wide warehouse-evidence__feedback">
                  <figcaption><strong>Client confirmation of pilot deployment</strong></figcaption>
                  <blockquote>
                    “We have successfully deployed these functions in three pilot plants”
                  </blockquote>
                  <p>Client project feedback, 27 March 2025</p>
                  <button
                    type="button"
                    aria-label="Enlarge the redacted client feedback email"
                    onClick={() => setPreview(imgClientFeedbackEmail)}
                  >
                    <img
                      src={imgClientFeedbackEmail}
                      alt="Redacted client email from 27 March 2025 confirming deployment in three pilot plants and positive user feedback."
                    />
                  </button>
                  <p>The workflow images show the Figma designs. Production screenshots aren’t available for this case study.</p>
                </figure>
              </div>
            </div>
          </div>
          <div className="warehouse-story bg-white">
            <div className="warehouse-story__inner w-[1120px]">
              <section className="flex flex-col gap-[16px] w-full">
                <h2 className="font-['Geist:SemiBold'] font-[650] leading-[42px] text-[32px] tracking-[-0.64px] text-[#0f172a]">
                  Designing for operations means designing for consequences.
                </h2>
                <p className="font-['Geist:Regular'] leading-[23px] text-[15px] text-[#475569]">
                  One of my biggest takeaways was that a successful interaction doesn't always mean a successful operation.
                </p>
                <p className="font-['Geist:Regular'] leading-[23px] text-[15px] text-[#475569]">
                  A barcode can be scanned correctly and still belong to the wrong work centre. A label can be printed and still require physical verification.
                </p>
                <p className="font-['Geist:Regular'] leading-[23px] text-[15px] text-[#475569]">
                  This project taught me to think beyond what happens on the interface and consider what happens because of it.
                </p>
              </section>
            </div>
          </div>
        </div>
        <div
          className="bg-white content-stretch flex flex-col h-[514px] items-start overflow-clip pt-[72px] relative shrink-0 w-full"
          data-node-id="233:4293"
          data-name="Footer"
        >
          <div
            className="content-stretch flex flex-col items-center relative shrink-0 w-full"
            data-node-id="233:4294"
            data-name="Container:margin"
          >
            <div
              className="content-stretch flex flex-col items-start max-w-[1280px] px-[80px] relative shrink-0 w-[1280px]"
              data-node-id="233:4295"
              data-name="Container"
            >
              <div
                className="content-stretch flex items-start justify-between relative shrink-0 w-full"
                data-node-id="233:4296"
                data-name="Container"
              >
                <div
                  className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0"
                  data-node-id="233:4297"
                  data-name="Container"
                >
                  <div
                    className="content-stretch flex items-center relative shrink-0"
                    data-node-id="233:4298"
                    data-name="Link"
                  >
                    <div
                      className="h-[31.109px] relative shrink-0 w-[168px]"
                      data-node-id="233:4299"
                      data-name="Image (NivethUX)"
                    >
                      <img
                        alt=""
                        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                        src={imgImageNivethUx}
                      />
                    </div>
                  </div>
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                    data-node-id="233:4300"
                    data-name="Heading 3"
                  >
                    <div
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[0] relative shrink-0 text-[#1e293b] text-[22px] whitespace-nowrap"
                      data-node-id="233:4301"
                    >
                      <p className="leading-[30.8px] mb-0">{`Brand & UI/UX Designer`}</p>
                      <p className="leading-[30.8px]">based in Bangalore</p>
                    </div>
                  </div>
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                    data-node-id="233:4302"
                    data-name="Paragraph"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#475569] text-[14px] whitespace-nowrap"
                      data-node-id="233:4303"
                    >{`Hi, I'm Nivethitha — a UI/UX and brand designer passionate about creating seamless digital experiences that connect and convert.`}</p>
                  </div>
                </div>
                <div
                  className="content-stretch flex flex-col items-start relative shrink-0 w-[61.789px]"
                  data-node-id="233:4304"
                  data-name="Container"
                >
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                    data-node-id="233:4305"
                    data-name="Container"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#0f172a] text-[14px] whitespace-nowrap"
                      data-node-id="233:4306"
                    >
                      Menu
                    </p>
                  </div>
                  <div
                    className="content-stretch flex flex-col gap-[16px] h-[164px] items-start pt-[20px] relative shrink-0 w-[61.789px]"
                    data-node-id="233:4307"
                    data-name="List"
                  >
                    <div
                      className="h-[24px] relative shrink-0 w-full"
                      data-node-id="233:4308"
                      data-name="List Item"
                    >
                      <div
                        className="absolute content-stretch flex h-[20px] items-center left-0 top-[2.5px]"
                        data-node-id="233:4309"
                        data-name="Link"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#334155] text-[14px] whitespace-nowrap"
                          data-node-id="233:4310"
                        >
                          Home
                        </p>
                      </div>
                    </div>
                    <div
                      className="h-[24px] relative shrink-0 w-full"
                      data-node-id="233:4311"
                      data-name="List Item"
                    >
                      <div
                        className="absolute content-stretch flex h-[20px] items-center left-0 top-[2.5px]"
                        data-node-id="233:4312"
                        data-name="Link"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#334155] text-[14px] whitespace-nowrap"
                          data-node-id="233:4313"
                        >
                          Work
                        </p>
                      </div>
                    </div>
                    <div
                      className="h-[24px] relative shrink-0 w-full"
                      data-node-id="233:4314"
                      data-name="List Item"
                    >
                      <div
                        className="absolute content-stretch flex h-[20px] items-center left-0 top-[2.5px]"
                        data-node-id="233:4315"
                        data-name="Link"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#334155] text-[14px] whitespace-nowrap"
                          data-node-id="233:4316"
                        >
                          About Me
                        </p>
                      </div>
                    </div>
                    <div
                      className="h-[24px] relative shrink-0 w-full"
                      data-node-id="233:4317"
                      data-name="List Item"
                    >
                      <div
                        className="absolute content-stretch flex h-[20px] items-center left-0 top-[2.5px]"
                        data-node-id="233:4318"
                        data-name="Link"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#334155] text-[14px] whitespace-nowrap"
                          data-node-id="233:4319"
                        >
                          Contact
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="content-stretch flex flex-col items-start relative shrink-0 w-[104.672px]"
                  data-node-id="233:4320"
                  data-name="Container"
                >
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                    data-node-id="233:4321"
                    data-name="Container"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[#475569] text-[13px] uppercase whitespace-nowrap"
                      data-node-id="233:4322"
                    >
                      SOCIAL
                    </p>
                  </div>
                  <div
                    className="content-stretch flex flex-col gap-[16px] h-[206px] items-start pt-[20px] relative shrink-0 w-[104.672px]"
                    data-node-id="233:4323"
                    data-name="List"
                  >
                    <div
                      className="h-[34.5px] relative shrink-0 w-full"
                      data-node-id="233:4324"
                      data-name="List Item"
                    >
                      <div
                        className="absolute content-stretch flex gap-[12px] items-center left-0 top-0"
                        data-node-id="233:4325"
                        data-name="Link"
                      >
                        <div
                          className="relative shrink-0 size-[28px]"
                          data-node-id="233:4326"
                          data-name="Image"
                        >
                          <img
                            alt=""
                            className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                            src={imgImage}
                          />
                        </div>
                        <div
                          className="content-stretch flex flex-col items-start relative shrink-0"
                          data-node-id="233:4327"
                          data-name="Text"
                        >
                          <p
                            className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#334155] text-[14px] whitespace-nowrap"
                            data-node-id="233:4328"
                          >
                            LinkedIn
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      className="h-[34.5px] relative shrink-0 w-full"
                      data-node-id="233:4329"
                      data-name="List Item"
                    >
                      <div
                        className="absolute content-stretch flex gap-[12px] items-center left-0 top-0"
                        data-node-id="233:4330"
                        data-name="Link"
                      >
                        <div
                          className="relative shrink-0 size-[28px]"
                          data-node-id="233:4331"
                          data-name="Image"
                        >
                          <img
                            alt=""
                            className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                            src={imgImage1}
                          />
                        </div>
                        <div
                          className="content-stretch flex flex-col items-start relative shrink-0"
                          data-node-id="233:4332"
                          data-name="Text"
                        >
                          <p
                            className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#334155] text-[14px] whitespace-nowrap"
                            data-node-id="233:4333"
                          >
                            Instagram
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      className="h-[34.5px] relative shrink-0 w-full"
                      data-node-id="233:4334"
                      data-name="List Item"
                    >
                      <div
                        className="absolute content-stretch flex gap-[12px] items-center left-0 top-0"
                        data-node-id="233:4335"
                        data-name="Link"
                      >
                        <div
                          className="relative shrink-0 size-[28px]"
                          data-node-id="233:4336"
                          data-name="Image"
                        >
                          <img
                            alt=""
                            className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                            src={imgImage2}
                          />
                        </div>
                        <div
                          className="content-stretch flex flex-col items-start relative shrink-0"
                          data-node-id="233:4337"
                          data-name="Text"
                        >
                          <p
                            className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#334155] text-[14px] whitespace-nowrap"
                            data-node-id="233:4338"
                          >
                            Behance
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      className="h-[34.5px] relative shrink-0 w-full"
                      data-node-id="233:4339"
                      data-name="List Item"
                    >
                      <div
                        className="absolute content-stretch flex gap-[12px] items-center left-0 top-0"
                        data-node-id="233:4340"
                        data-name="Link"
                      >
                        <div
                          className="relative shrink-0 size-[28px]"
                          data-node-id="233:4341"
                          data-name="Image"
                        >
                          <img
                            alt=""
                            className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                            src={imgImage3}
                          />
                        </div>
                        <div
                          className="content-stretch flex flex-col items-start relative shrink-0"
                          data-node-id="233:4342"
                          data-name="Text"
                        >
                          <p
                            className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#334155] text-[14px] whitespace-nowrap"
                            data-node-id="233:4343"
                          >
                            Dribbble
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="content-stretch flex flex-col items-start pt-[56px] relative shrink-0 w-full"
                data-node-id="233:4344"
                data-name="Container:margin"
              >
                <div
                  className="content-stretch flex h-[160px] items-end justify-center overflow-clip relative shrink-0 w-[1120px]"
                  data-node-id="233:4345"
                  data-name="Container"
                >
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0"
                    data-node-id="233:4346"
                    data-name="Text"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:Bold'] font-bold leading-[184.8px] relative shrink-0 text-[#e2e8f0] text-[220px] tracking-[-11px] whitespace-nowrap"
                      data-node-id="233:4347"
                    >
                      NivethUX
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="absolute content-stretch flex items-center left-[80px] pb-[32px] pt-[20px] top-[372px] w-[1120px]"
                data-node-id="233:4348"
                data-name="Container"
              >
                <div
                  className="content-stretch flex flex-col items-start relative shrink-0"
                  data-node-id="233:4349"
                  data-name="Text"
                >
                  <p
                    className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[18px] relative shrink-0 text-[#475569] text-[13px] whitespace-nowrap"
                    data-node-id="233:4350"
                  >
                    © 2026 Nivethitha R B
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {preview && (
        <button
          className="image-preview"
          type="button"
          aria-label="Close image preview"
          onClick={(event) => {
            event.stopPropagation();
            setPreview(null);
          }}
        >
          <img src={preview} alt="Expanded case study evidence" />
          <span>Click anywhere to close</span>
        </button>
      )}
    </main>
  );
}
