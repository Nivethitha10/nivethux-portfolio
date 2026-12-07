import { useState } from "react";
import type React from "react";
import "../warehouse-utilities.css";
import "./WarehouseFigma.css";

const assetPathPrefix = "/assets/warehouse-case-study";
const imgImageNivethUx = `${assetPathPrefix}/31352.png`;
const imgImageWarehouseOperationsInterfaceDisplayedOnARuggedZebraHandheld = `${assetPathPrefix}/2051b.png`;
const imgImage01InstantReplenishmentScan = `${assetPathPrefix}/b5f41.png`;
const imgImage02FastScanWithHoldCommit = `${assetPathPrefix}/34393.png`;
const imgImage03StrictlyGuardedBlockValidation = `${assetPathPrefix}/7b147.png`;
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
const imgImage = `${assetPathPrefix}/244fe.png`;
const imgImage1 = `${assetPathPrefix}/13e56.png`;
const imgImage2 = `${assetPathPrefix}/fffc8.png`;
const imgImage3 = `${assetPathPrefix}/fd15c.png`;
const imgIcon = `${assetPathPrefix}/a7686.svg`;
const imgIcon1 = `${assetPathPrefix}/94078.svg`;
const imgImage19Vectorized = `${assetPathPrefix}/8e552.svg`;
const imgImage20Vectorized = `${assetPathPrefix}/695ee.svg`;
const imgImage21Vectorized = `${assetPathPrefix}/b24d9.svg`;
const imgImage22Vectorized = `${assetPathPrefix}/8b63a.svg`;
const imgImage23Vectorized = `${assetPathPrefix}/26521.svg`;
const imgImage24Vectorized = `${assetPathPrefix}/a7816.svg`;
const imgImage25Vectorized = `${assetPathPrefix}/55ee3.svg`;
const imgImage26Vectorized = `${assetPathPrefix}/39530.svg`;

type WorkflowScreen = {
  image: string;
  label: string;
};

const preserialScreens: WorkflowScreen[] = [
  { image: imgImage01ScanMaterialLabel, label: "Scan material identifier" },
  { image: imgImage02PrintProgress, label: "Generate and print labels" },
  { image: imgImage03LabelVerification, label: "Verify printed labels" },
  { image: imgImage04SerialCollision, label: "Handle serial conflicts" },
];

const kanbanScreens: WorkflowScreen[] = [
  { image: imgImage01InstantReplenishmentScan, label: "Scan Kanban card" },
  { image: imgImage02EmptySuccess, label: "Receive replenishment confirmation" },
  { image: imgImage03WrongLineException, label: "Resolve work-centre mismatch" },
];

const closeTruckScreens: WorkflowScreen[] = [
  { image: imgImage01HighSpeedLoading, label: "Scan and load pallets" },
  { image: imgImage02VerifyShipment, label: "Review shipment progress" },
  { image: imgImage03HoldToCloseAction, label: "Hold to confirm closure" },
  { image: imgImage04RouteGuardBlock, label: "Resolve incorrect dock assignments" },
];

function WorkflowScanner({
  screens,
  onPreview,
}: {
  screens: WorkflowScreen[];
  onPreview: (image: string) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const screen = screens[activeIndex];
  const advance = () => setActiveIndex((index) => (index + 1) % screens.length);
  const nextLabel = activeIndex === screens.length - 1 ? "Restart" : "Next";

  return (
    <figure className="workflow-scanner">
      <button
        className="workflow-scanner__device"
        type="button"
        aria-label={`${nextLabel} workflow screen`}
        onClick={advance}
      >
        <span className="workflow-scanner__bezel" aria-hidden="true" />
        <img src={screen.image} alt="" />
      </button>
      <figcaption aria-live="polite" aria-atomic="true">
        Step {activeIndex + 1} of {screens.length} · {screen.label}
      </figcaption>
      <div className="workflow-scanner__controls">
        <button
          type="button"
          disabled={activeIndex === 0}
          onClick={() => setActiveIndex((index) => index - 1)}
        >
          Previous
        </button>
        <button type="button" onClick={advance}>{nextLabel}</button>
        <button type="button" onClick={() => onPreview(screen.image)}>Zoom</button>
      </div>
    </figure>
  );
}

export function WarehouseFigma() {
  const [preview, setPreview] = useState<string | null>(null);

  const handlePageClick = (event: React.MouseEvent<HTMLElement>) => {
    const image = (event.target as HTMLElement).closest<HTMLImageElement>("img");
    if (image && !image.closest(".workflow-scanner") && image.src.includes("/assets/warehouse-case-study/")) {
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
              <div
                className="content-stretch flex flex-col items-start pt-[56px] relative shrink-0 w-full"
                data-node-id="233:3568"
                data-name="Container:margin"
              >
                <div
                  className="gap-[12px] grid grid-cols-6 relative shrink-0 w-full"
                  data-node-id="233:3569"
                  data-name="Container"
                >
                  <div
                    className="bg-[#f8fafc] border border-[#e2e8f0] border-solid col-1 content-stretch flex flex-col gap-[4px] h-[74px] items-start justify-self-stretch min-h-[59px] px-[20px] py-[10px] relative rounded-[8px] row-1 self-start shrink-0"
                    data-node-id="233:3570"
                    data-name="Container"
                  >
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                      data-node-id="233:3571"
                      data-name="Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[14px] relative shrink-0 text-[#475569] text-[11px] whitespace-nowrap"
                        data-node-id="233:3572"
                      >
                        ROLE
                      </p>
                    </div>
                    <div
                      className="content-stretch flex flex-col h-[17px] items-start overflow-clip relative shrink-0 w-full"
                      data-node-id="233:3573"
                      data-name="Bold Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Medium'] font-[550] leading-[17px] overflow-hidden relative shrink-0 text-[#0f172a] text-[13px] text-ellipsis w-full whitespace-nowrap"
                        data-node-id="233:3574"
                      >
                        UX Designer
                      </p>
                    </div>
                  </div>
                  <div
                    className="bg-[#f8fafc] border border-[#e2e8f0] border-solid col-3 content-stretch flex flex-col gap-[4px] items-start justify-center justify-self-stretch min-h-[59px] px-[20px] py-[10px] relative rounded-[8px] row-1 self-start shrink-0"
                    data-node-id="233:3575"
                    data-name="Container"
                  >
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                      data-node-id="233:3576"
                      data-name="Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[14px] relative shrink-0 text-[#475569] text-[11px] uppercase whitespace-nowrap"
                        data-node-id="233:3577"
                      >
                        Platform
                      </p>
                    </div>
                    <div
                      className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full"
                      data-node-id="233:3578"
                      data-name="Bold Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Medium'] font-[550] leading-[17px] relative shrink-0 text-[#0f172a] text-[13px] w-full"
                        data-node-id="233:3579"
                      >
                        Zebra TC52 / TC57
                      </p>
                    </div>
                  </div>
                  <div
                    className="bg-[#f8fafc] border border-[#e2e8f0] border-solid col-4 content-stretch flex flex-col gap-[4px] h-[74px] items-start justify-self-stretch min-h-[59px] px-[20px] py-[10px] relative rounded-[8px] row-1 self-start shrink-0"
                    data-node-id="233:3580"
                    data-name="Container"
                  >
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                      data-node-id="233:3581"
                      data-name="Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[14px] relative shrink-0 text-[#475569] text-[11px] whitespace-nowrap"
                        data-node-id="233:3582"
                      >
                        Collaboration
                      </p>
                    </div>
                    <div
                      className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px overflow-clip relative w-full"
                      data-node-id="233:3583"
                      data-name="Bold Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Medium'] font-[550] leading-[17px] relative shrink-0 text-[#0f172a] text-[13px] w-full"
                        data-node-id="233:3584"
                      >
                        Client stakeholders &amp; developers
                      </p>
                    </div>
                  </div>
                  <div
                    className="bg-[#f8fafc] border border-[#e2e8f0] border-solid col-5 content-stretch flex flex-col gap-[4px] h-[74px] items-start justify-self-stretch min-h-[59px] px-[20px] py-[10px] relative rounded-[8px] row-1 self-start shrink-0"
                    data-node-id="233:3585"
                    data-name="Container"
                  >
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                      data-node-id="233:3586"
                      data-name="Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[14px] relative shrink-0 text-[#475569] text-[11px] whitespace-nowrap"
                        data-node-id="233:3587"
                      >
                        Status
                      </p>
                    </div>
                    <div
                      className="content-stretch flex flex-col h-[17px] items-start overflow-clip relative shrink-0 w-full"
                      data-node-id="233:3588"
                      data-name="Bold Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Medium'] font-[550] leading-[17px] relative shrink-0 text-[#0f172a] text-[13px] whitespace-nowrap"
                        data-node-id="233:3589"
                      >
                        Implemented
                      </p>
                    </div>
                  </div>
                  <div
                    className="bg-[#f8fafc] border border-[#e2e8f0] border-solid col-2 content-stretch flex flex-col gap-[4px] h-[74px] items-start justify-self-stretch min-h-[59px] px-[20px] py-[10px] relative rounded-[8px] row-1 self-start shrink-0"
                    data-node-id="233:3590"
                    data-name="Container"
                  >
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                      data-node-id="233:3591"
                      data-name="Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[14px] relative shrink-0 text-[#475569] text-[11px] uppercase whitespace-nowrap"
                        data-node-id="233:3592"
                      >
                        Project
                      </p>
                    </div>
                    <div
                      className="content-stretch flex flex-col h-[17px] items-start overflow-clip relative shrink-0 w-full"
                      data-node-id="233:3593"
                      data-name="Bold Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Medium'] font-[550] leading-[17px] relative shrink-0 text-[#0f172a] text-[13px] whitespace-nowrap"
                        data-node-id="233:3594"
                      >
                        Enterprise client project
                      </p>
                    </div>
                  </div>
                  <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid col-6 row-1 flex flex-col gap-[4px] min-h-[74px] px-[20px] py-[10px] rounded-[8px]">
                    <p className="font-[650] leading-[14px] text-[#475569] text-[11px] uppercase">Scope</p>
                    <p className="font-[550] leading-[17px] text-[#0f172a] text-[13px]">8 operational workflows</p>
                  </div>
                </div>
              </div>
              <div
                className="content-stretch flex flex-col items-start pt-[56px] relative shrink-0 w-full"
                data-node-id="233:3595"
                data-name="Container:margin"
              >
                <div
                  className="grid grid-cols-[_1120px] grid-rows-[_800px] min-h-[800px] relative shrink-0 w-full"
                  data-node-id="233:3596"
                  data-name="Container"
                >
                  <div
                    className="bg-[#101820] border-8 border-[#111827] border-solid col-1 content-stretch drop-shadow-[0px_26px_27.5px_rgba(15,23,42,0.2),0px_5px_7px_rgba(15,23,42,0.12)] flex flex-col h-[685px] items-start justify-self-center pt-[24px] relative rounded-[30px] row-1 self-center shrink-0 w-[310px]"
                    data-node-id="233:3597"
                    data-name="Container"
                  >
                    <div
                      className="flex-[645_0_0] min-h-px relative rounded-bl-[16px] rounded-br-[16px] w-[294px]"
                      data-node-id="233:3598"
                      data-name="Image (Warehouse operations interface displayed on a rugged Zebra handheld)"
                    >
                      <img
                        alt=""
                        className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[16px] rounded-br-[16px] size-full"
                        src={imgImageWarehouseOperationsInterfaceDisplayedOnARuggedZebraHandheld}
                      />
                    </div>
                    <div
                      className="absolute bg-[#334155] h-[86px] left-[-10px] rounded-[4px] top-[100.34px] w-[5px]"
                      data-node-id="233:3599"
                      data-name="Text"
                    />
                    <div
                      className="absolute bg-[#334155] h-[86px] left-[299px] rounded-[4px] top-[100.34px] w-[5px]"
                      data-node-id="233:3600"
                      data-name="Text"
                    />
                    <div
                      className="absolute content-stretch flex gap-[8px] h-[24px] items-center justify-center left-0 top-0 w-[294px]"
                      data-node-id="233:3601"
                      data-name="Container"
                    >
                      <div
                        className="bg-[#475569] h-[3px] relative rounded-[3px] shrink-0 w-[41px]"
                        data-node-id="233:3602"
                        data-name="Italic Text"
                      />
                      <div
                        className="bg-[#263d47] relative rounded-[2.5px] shrink-0 size-[5px]"
                        data-node-id="233:3603"
                        data-name="Bold Text"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="bg-[#e2e8f0] h-px relative shrink-0 w-full"
                data-node-id="233:3604"
                data-name="Container"
              />
            </div>
          </div>
          <div
            className="content-stretch flex flex-col items-start pt-[80px] relative shrink-0 w-full"
            data-node-id="233:3605"
            data-name="Section:margin"
          >
            <div
              className="bg-white content-start flex flex-wrap items-start justify-center relative shrink-0 w-full"
              data-node-id="233:3606"
              data-name="Section"
            >
              <div
                className="content-stretch flex flex-col items-start pb-[64px] pt-[80px] relative shrink-0 w-[1120px]"
                data-node-id="233:3607"
                data-name="Container"
              >
                <div
                  className="content-stretch flex flex-col gap-[30px] items-start relative shrink-0 w-full"
                  data-node-id="233:3608"
                  data-name="Container"
                >
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0"
                    data-node-id="233:3609"
                    data-name="Heading 2"
                  >
                    <div
                      className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0"
                      data-node-id="233:3610"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[14px] tracking-[2.8px] uppercase whitespace-nowrap"
                        data-node-id="233:3611"
                      >
                        Project Context
                      </p>
                      <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                        <span className="leading-[40px] text-[32px]">
                          Designing within an established product.
                        </span>
                      </li>
                    </div>
                  </div>
                  <div
                    className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[20px] items-start leading-[24px] relative shrink-0 text-[#475569] text-[16px] w-full"
                    data-node-id="233:3613"
                    data-name="Paragraph"
                  >
                    <p className="relative shrink-0 w-[603px]" data-node-id="233:3614">
                      I joined an ongoing warehouse management project with documented operational requirements, established workflows and an existing design system.
                    </p>
                    <p className="relative shrink-0 w-[603px]" data-node-id="233:3616">
                      My responsibility was to translate these requirements into functional interfaces, clarify interaction behaviour with stakeholders and support implementation alongside developers.
                    </p>
                  </div>
                </div>
                <div
                  className="gap-y-[10px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] pt-[64px] relative shrink-0 w-full"
                  data-node-id="233:3618"
                  data-name="Container:margin"
                >
                  <div
                    className="content-stretch flex gap-[8px] items-center justify-self-stretch relative self-start shrink-0"
                    data-node-id="233:3619"
                    data-name="Container"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                      data-node-id="233:3620"
                    >
                      01
                    </p>
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0"
                      data-node-id="233:3621"
                      data-name="Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#475569] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                        data-node-id="233:3622"
                      >
                        What I inherited and contributed
                      </p>
                    </div>
                  </div>
                  <div
                    className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] relative self-start shrink-0 w-[1120px]"
                    data-node-id="233:3623"
                    data-name="Container"
                  >
                    <div
                      className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start justify-self-stretch p-[32px] relative rounded-[12px] self-stretch shrink-0"
                      data-node-id="233:3624"
                      data-name="Article"
                    >
                      <div
                        className="bg-[#f1f5f9] grid grid-cols-[_48px] grid-rows-[_48px] relative rounded-[10px] shrink-0 size-[48px]"
                        data-node-id="233:3625"
                        data-name="Container"
                      >
                        <div
                          className="aspect-[512/512] col-1 justify-self-stretch relative row-1 shrink-0"
                          data-node-id="233:3626"
                          data-name="image 19 [Vectorized]"
                        >
                          <img
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src={imgImage19Vectorized}
                          />
                        </div>
                      </div>
                      <div
                        className="content-stretch flex flex-col h-[48px] items-start pt-[20px] relative shrink-0 w-[296.664px]"
                        data-node-id="233:3637"
                        data-name="Heading 3"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[28px] relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap"
                          data-node-id="233:3638"
                        >
                          Established requirements
                        </p>
                      </div>
                      <div
                        className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-[296.664px]"
                        data-node-id="233:3639"
                        data-name="Paragraph"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#475569] text-[14px] w-[297px]"
                          data-node-id="233:3640"
                        >
                          Documented business requirements and operational workflows.
                        </p>
                      </div>
                    </div>
                    <div
                      className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start justify-self-stretch p-[32px] relative rounded-[12px] self-stretch shrink-0"
                      data-node-id="233:3641"
                      data-name="Article"
                    >
                      <div
                        className="bg-[#f1f5f9] grid grid-cols-[_48px] grid-rows-[_48px] relative rounded-[10px] shrink-0 size-[48px]"
                        data-node-id="233:3642"
                        data-name="Container"
                      >
                        <div
                          className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[24px]"
                          data-node-id="233:3643"
                          data-name="image 20 [Vectorized]"
                        >
                          <img
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src={imgImage20Vectorized}
                          />
                        </div>
                      </div>
                      <div
                        className="content-stretch flex flex-col h-[48px] items-start pt-[20px] relative shrink-0 w-[296.664px]"
                        data-node-id="233:3650"
                        data-name="Heading 3"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[28px] relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap"
                          data-node-id="233:3651"
                        >
                          Existing design foundations
                        </p>
                      </div>
                      <div
                        className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-[296.664px]"
                        data-node-id="233:3652"
                        data-name="Paragraph"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#475569] text-[14px] w-[297px]"
                          data-node-id="233:3653"
                        >
                          Established product direction, visual language, reusable components and styles.
                        </p>
                      </div>
                    </div>
                    <div
                      className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start justify-self-stretch p-[32px] relative rounded-[12px] self-stretch shrink-0"
                      data-node-id="233:3654"
                      data-name="Article"
                    >
                      <div
                        className="bg-[#f1f5f9] grid grid-cols-[_48px] grid-rows-[_48px] relative rounded-[10px] shrink-0 size-[48px]"
                        data-node-id="233:3655"
                        data-name="Container"
                      >
                        <div
                          className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[24px]"
                          data-node-id="233:3656"
                          data-name="image 21 [Vectorized]"
                        >
                          <img
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src={imgImage21Vectorized}
                          />
                        </div>
                      </div>
                      <div
                        className="content-stretch flex flex-col h-[48px] items-start pt-[20px] relative shrink-0 w-[296.664px]"
                        data-node-id="233:3659"
                        data-name="Heading 3"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[28px] relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap"
                          data-node-id="233:3660"
                        >
                          Interface design
                        </p>
                      </div>
                      <div
                        className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-[296.664px]"
                        data-node-id="233:3661"
                        data-name="Paragraph"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#475569] text-[14px] w-[297px]"
                          data-node-id="233:3662"
                        >
                          Designed interfaces across eight warehouse workflows, including scanning, validation and recovery states.
                        </p>
                      </div>
                    </div>
                    <div
                      className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start justify-self-stretch p-[32px] relative rounded-[12px] self-stretch shrink-0"
                      data-node-id="233:3663"
                      data-name="Article"
                    >
                      <div
                        className="bg-[#f1f5f9] grid grid-cols-[_48px] grid-rows-[_48px] relative rounded-[10px] shrink-0 size-[48px]"
                        data-node-id="233:3664"
                        data-name="Container"
                      >
                        <div
                          className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[24px]"
                          data-node-id="233:3665"
                          data-name="image 22 [Vectorized]"
                        >
                          <img
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src={imgImage22Vectorized}
                          />
                        </div>
                      </div>
                      <div
                        className="content-stretch flex flex-col h-[48px] items-start pt-[20px] relative shrink-0 w-[296.664px]"
                        data-node-id="233:3669"
                        data-name="Heading 3"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[28px] relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap"
                          data-node-id="233:3670"
                        >
                          Design system
                        </p>
                      </div>
                      <div
                        className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-[296.664px]"
                        data-node-id="233:3671"
                        data-name="Paragraph"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#475569] text-[14px] w-[297px]"
                          data-node-id="233:3672"
                        >
                          Extended the existing system using variables and tokens.
                        </p>
                      </div>
                    </div>
                    <div
                      className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start justify-self-stretch p-[32px] relative rounded-[12px] self-stretch shrink-0"
                      data-node-id="233:3673"
                      data-name="Article"
                    >
                      <div
                        className="bg-[#f1f5f9] grid grid-cols-[_48px] grid-rows-[_48px] relative rounded-[10px] shrink-0 size-[48px]"
                        data-node-id="233:3674"
                        data-name="Container"
                      >
                        <div
                          className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[24px]"
                          data-node-id="233:3675"
                          data-name="image 23 [Vectorized]"
                        >
                          <img
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src={imgImage23Vectorized}
                          />
                        </div>
                      </div>
                      <div
                        className="content-stretch flex flex-col h-[48px] items-start pt-[20px] relative shrink-0 w-[296.664px]"
                        data-node-id="233:3680"
                        data-name="Heading 3"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[28px] relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap"
                          data-node-id="233:3681"
                        >
                          Collaboration
                        </p>
                      </div>
                      <div
                        className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-[296.664px]"
                        data-node-id="233:3682"
                        data-name="Paragraph"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#475569] text-[14px] w-[297px]"
                          data-node-id="233:3683"
                        >
                          Aligned operational expectations with client stakeholders.
                        </p>
                      </div>
                    </div>
                    <div
                      className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start justify-self-stretch p-[32px] relative rounded-[12px] self-stretch shrink-0"
                      data-node-id="233:3684"
                      data-name="Article"
                    >
                      <div
                        className="bg-[#f1f5f9] grid grid-cols-[_48px] grid-rows-[_48px] relative rounded-[10px] shrink-0 size-[48px]"
                        data-node-id="233:3685"
                        data-name="Container"
                      >
                        <div
                          className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[24px]"
                          data-node-id="233:3686"
                          data-name="image 24 [Vectorized]"
                        >
                          <img
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src={imgImage24Vectorized}
                          />
                        </div>
                      </div>
                      <div
                        className="content-stretch flex flex-col h-[48px] items-start pt-[20px] relative shrink-0 w-[296.664px]"
                        data-node-id="233:3691"
                        data-name="Heading 3"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[28px] relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap"
                          data-node-id="233:3692"
                        >
                          Implementation
                        </p>
                      </div>
                      <div
                        className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-[296.664px]"
                        data-node-id="233:3693"
                        data-name="Paragraph"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#475569] text-[14px] w-[297px]"
                          data-node-id="233:3694"
                        >
                          Supported developers through implementation.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="content-stretch flex flex-col items-start pt-[64px] relative shrink-0 w-full"
                  data-node-id="233:3716"
                  data-name="Container:margin"
                >
                  <div
                    className="bg-[#e2e8f0] h-px relative shrink-0 w-[1120px]"
                    data-node-id="233:3717"
                    data-name="Container"
                  />
                </div>
              </div>
            </div>
          </div>
          <div
            className="bg-white content-stretch flex flex-col items-center relative shrink-0 w-full"
            data-node-id="233:3718"
            data-name="Section"
          >
            <div
              className="content-stretch flex flex-col items-start pb-[60px] pt-[80px] relative shrink-0 w-[1120px]"
              data-node-id="233:3719"
              data-name="Container"
            >
              <h2
                className="font-['Geist:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[#0f172a] text-[32px] tracking-[-0.64px]"
                data-node-id="233:3723"
              >
                Three workflows across the material lifecycle
              </h2>
              <div
                className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0"
                data-node-id="233:3724"
                data-name="Paragraph:margin"
              >
                <p
                  className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[24px] relative shrink-0 text-[#475569] text-[16px] max-w-[940px]"
                  data-node-id="233:3725"
                >
                  Of the eight workflows I designed, these three show how materials move from inventory preparation through production replenishment to outbound dispatch.
                </p>
              </div>
              <div
                className="content-stretch flex flex-col items-start pt-[20px] relative shrink-0 w-full"
                data-node-id="233:3726"
                data-name="Container:margin"
              >
                <div
                  className="gap-x-[40px] gap-y-[40px] grid grid-cols-[___346.66px_346.66px_346.66px] grid-rows-[_104px] relative shrink-0 w-full"
                  data-node-id="233:3727"
                  data-name="Container"
                >
                  <div
                    className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0"
                    data-node-id="233:3728"
                    data-name="Article"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[16.5px] relative shrink-0 text-[#2563eb] text-[11px] tracking-[1.1px] whitespace-nowrap"
                      data-node-id="233:3729"
                    >
                      Prepare
                    </p>
                    <div
                      className="content-stretch flex flex-col h-[32px] items-start pt-[8px] relative shrink-0 w-[346.664px]"
                      data-node-id="233:3730"
                      data-name="Heading 3"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[24px] relative shrink-0 text-[#0f172a] text-[18px] whitespace-nowrap"
                        data-node-id="233:3731"
                      >
                        01. Preserial Stock Creation
                      </p>
                    </div>
                    <div
                      className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0 w-[346.664px]"
                      data-node-id="233:3732"
                      data-name="Paragraph"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#475569] text-[14px] w-[347px]"
                        data-node-id="233:3733"
                      >
                        Generate, print and verify serialized labels for physical inventory.
                      </p>
                    </div>
                  </div>
                  <div
                    className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0"
                    data-node-id="233:3734"
                    data-name="Article"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[16.5px] relative shrink-0 text-[#2563eb] text-[11px] tracking-[1.1px] whitespace-nowrap"
                      data-node-id="233:3735"
                    >
                      Replenish
                    </p>
                    <div
                      className="content-stretch flex flex-col h-[32px] items-start pt-[8px] relative shrink-0 w-[346.664px]"
                      data-node-id="233:3736"
                      data-name="Heading 3"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[24px] relative shrink-0 text-[#0f172a] text-[18px] whitespace-nowrap"
                        data-node-id="233:3737"
                      >
                        02. Kanban Classic
                      </p>
                    </div>
                    <div
                      className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0 w-[346.664px]"
                      data-node-id="233:3738"
                      data-name="Paragraph"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#475569] text-[14px] w-[347px]"
                        data-node-id="233:3739"
                      >
                        Identify materials requiring replenishment on production lines.
                      </p>
                    </div>
                  </div>
                  <div
                    className="col-3 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0"
                    data-node-id="233:3740"
                    data-name="Article"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[16.5px] relative shrink-0 text-[#2563eb] text-[11px] tracking-[1.1px] whitespace-nowrap"
                      data-node-id="233:3741"
                    >
                      Dispatch
                    </p>
                    <div
                      className="content-stretch flex flex-col h-[32px] items-start pt-[8px] relative shrink-0 w-[346.664px]"
                      data-node-id="233:3742"
                      data-name="Heading 3"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[24px] relative shrink-0 text-[#0f172a] text-[18px] whitespace-nowrap"
                        data-node-id="233:3743"
                      >
                        03. Close Truck
                      </p>
                    </div>
                    <div
                      className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0 w-[346.664px]"
                      data-node-id="233:3744"
                      data-name="Paragraph"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#475569] text-[14px] w-[347px]"
                        data-node-id="233:3745"
                      >
                        Verify loaded pallets and complete outbound shipments.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="content-stretch flex flex-col items-start py-[20px] relative shrink-0 w-full"
                data-node-id="233:3746"
                data-name="Container:margin"
              >
                <div
                  className="gap-x-[22px] gap-y-[22px] grid grid-cols-[___358.66px_358.66px_358.66px] grid-rows-[_516px] relative shrink-0 w-full"
                  data-node-id="233:3747"
                  data-name="Container"
                >
                  <div
                    className="col-2 content-stretch flex flex-col items-center justify-self-stretch relative row-1 self-stretch shrink-0"
                    data-node-id="233:3748"
                    data-name="Figure"
                  >
                    <div
                      className="bg-[#101820] border-7 border-[#111827] border-solid content-stretch drop-shadow-[0px_26px_27.5px_rgba(15,23,42,0.2),0px_5px_7px_rgba(15,23,42,0.12)] flex flex-col h-[484px] items-start pt-[19px] relative rounded-[25px] shrink-0 w-[220px]"
                      data-node-id="233:3749"
                      data-name="Container"
                    >
                      <div
                        className="flex-[451_0_0] min-h-px relative rounded-bl-[16px] rounded-br-[16px] w-[206px]"
                        data-node-id="233:3750"
                        data-name="Image (01. Instant replenishment scan)"
                      >
                        <img
                          alt=""
                          className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[16px] rounded-br-[16px] size-full"
                          src={imgImage01InstantReplenishmentScan}
                        />
                      </div>
                      <div
                        className="absolute bg-[#334155] h-[70px] left-[-10px] rounded-[4px] top-[70.5px] w-[5px]"
                        data-node-id="233:3751"
                        data-name="Text"
                      />
                      <div
                        className="absolute bg-[#334155] h-[70px] left-[211px] rounded-[4px] top-[70.5px] w-[5px]"
                        data-node-id="233:3752"
                        data-name="Text"
                      />
                      <div
                        className="absolute content-stretch flex gap-[8px] h-[19px] items-center justify-center left-0 top-0 w-[206px]"
                        data-node-id="233:3753"
                        data-name="Container"
                      >
                        <div
                          className="bg-[#475569] h-[3px] relative rounded-[3px] shrink-0 w-[33px]"
                          data-node-id="233:3754"
                          data-name="Italic Text"
                        />
                        <div
                          className="bg-[#263d47] relative rounded-[2px] shrink-0 size-[4px]"
                          data-node-id="233:3755"
                          data-name="Bold Text"
                        />
                      </div>
                    </div>
                    <div
                      className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0"
                      data-node-id="233:3756"
                      data-name="Figcaption:margin"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Medium'] font-[550] leading-[20px] relative shrink-0 text-[#0f172a] text-[13px] text-center whitespace-nowrap"
                        data-node-id="233:3757"
                      >
                        Kanban replenishment scan
                      </p>
                    </div>
                  </div>
                  <div
                    className="col-3 content-stretch flex flex-col items-center justify-self-stretch relative row-1 self-stretch shrink-0"
                    data-node-id="233:3758"
                    data-name="Figure"
                  >
                    <div
                      className="bg-[#101820] border-7 border-[#111827] border-solid content-stretch drop-shadow-[0px_26px_27.5px_rgba(15,23,42,0.2),0px_5px_7px_rgba(15,23,42,0.12)] flex flex-col h-[484px] items-start pt-[19px] relative rounded-[25px] shrink-0 w-[220px]"
                      data-node-id="233:3759"
                      data-name="Container"
                    >
                      <div
                        className="flex-[451_0_0] min-h-px relative rounded-bl-[16px] rounded-br-[16px] w-[206px]"
                        data-node-id="233:3760"
                        data-name="Image (02. Fast scan with hold-commit)"
                      >
                        <img
                          alt=""
                          className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[16px] rounded-br-[16px] size-full"
                          src={imgImage02FastScanWithHoldCommit}
                        />
                      </div>
                      <div
                        className="absolute bg-[#334155] h-[70px] left-[-10px] rounded-[4px] top-[70.5px] w-[5px]"
                        data-node-id="233:3761"
                        data-name="Text"
                      />
                      <div
                        className="absolute bg-[#334155] h-[70px] left-[211px] rounded-[4px] top-[70.5px] w-[5px]"
                        data-node-id="233:3762"
                        data-name="Text"
                      />
                      <div
                        className="absolute content-stretch flex gap-[8px] h-[19px] items-center justify-center left-0 top-0 w-[206px]"
                        data-node-id="233:3763"
                        data-name="Container"
                      >
                        <div
                          className="bg-[#475569] h-[3px] relative rounded-[3px] shrink-0 w-[33px]"
                          data-node-id="233:3764"
                          data-name="Italic Text"
                        />
                        <div
                          className="bg-[#263d47] relative rounded-[2px] shrink-0 size-[4px]"
                          data-node-id="233:3765"
                          data-name="Bold Text"
                        />
                      </div>
                    </div>
                    <div
                      className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0"
                      data-node-id="233:3766"
                      data-name="Figcaption:margin"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Medium'] font-[550] leading-[20px] relative shrink-0 text-[#0f172a] text-[13px] text-center whitespace-nowrap"
                        data-node-id="233:3767"
                      >
                        Press and hold to close shipment
                      </p>
                    </div>
                  </div>
                  <div
                    className="col-1 content-stretch flex flex-col items-center justify-self-stretch relative row-1 self-stretch shrink-0"
                    data-node-id="233:3768"
                    data-name="Figure"
                  >
                    <div
                      className="bg-[#101820] border-7 border-[#111827] border-solid content-stretch drop-shadow-[0px_26px_27.5px_rgba(15,23,42,0.2),0px_5px_7px_rgba(15,23,42,0.12)] flex flex-col h-[484px] items-start pt-[19px] relative rounded-[25px] shrink-0 w-[220px]"
                      data-node-id="233:3769"
                      data-name="Container"
                    >
                      <div
                        className="flex-[451_0_0] min-h-px relative rounded-bl-[16px] rounded-br-[16px] w-[206px]"
                        data-node-id="233:3770"
                        data-name="Image (03. Strictly guarded block validation)"
                      >
                        <img
                          alt=""
                          className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[16px] rounded-br-[16px] size-full"
                          src={imgImage03StrictlyGuardedBlockValidation}
                        />
                      </div>
                      <div
                        className="absolute bg-[#334155] h-[70px] left-[-10px] rounded-[4px] top-[70.5px] w-[5px]"
                        data-node-id="233:3771"
                        data-name="Text"
                      />
                      <div
                        className="absolute bg-[#334155] h-[70px] left-[211px] rounded-[4px] top-[70.5px] w-[5px]"
                        data-node-id="233:3772"
                        data-name="Text"
                      />
                      <div
                        className="absolute content-stretch flex gap-[8px] h-[19px] items-center justify-center left-0 top-0 w-[206px]"
                        data-node-id="233:3773"
                        data-name="Container"
                      >
                        <div
                          className="bg-[#475569] h-[3px] relative rounded-[3px] shrink-0 w-[33px]"
                          data-node-id="233:3774"
                          data-name="Italic Text"
                        />
                        <div
                          className="bg-[#263d47] relative rounded-[2px] shrink-0 size-[4px]"
                          data-node-id="233:3775"
                          data-name="Bold Text"
                        />
                      </div>
                    </div>
                    <div
                      className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0"
                      data-node-id="233:3776"
                      data-name="Figcaption:margin"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Medium'] font-[550] leading-[20px] relative shrink-0 text-[#0f172a] text-[13px] text-center whitespace-nowrap"
                        data-node-id="233:3777"
                      >
                        Serial conflict during verification
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="bg-white content-stretch flex flex-col items-center relative shrink-0 w-full"
            data-node-id="233:3779"
            data-name="Section"
          >
            <div
              className="content-stretch flex flex-col gap-[48px] items-start pb-[80px] relative shrink-0 w-[1120px]"
              data-node-id="233:3780"
              data-name="Container"
            >
              <div
                className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                data-node-id="233:3781"
                data-name="Header"
              >
                <div
                  className="bg-[#e2e8f0] h-px relative shrink-0 w-full"
                  data-node-id="233:3782"
                  data-name="Container"
                />
                <div
                  className="content-stretch flex flex-col items-start pt-[30px] relative shrink-0 w-full"
                  data-node-id="233:3783"
                  data-name="Heading 2:margin"
                >
                  <div
                    className="[word-break:break-word] content-stretch flex font-['Geist:SemiBold'] font-[650] gap-[14px] h-[42px] items-start leading-[42px] relative shrink-0 text-[32px] tracking-[-0.64px] w-full whitespace-nowrap"
                    data-node-id="233:3784"
                    data-name="Heading 2"
                  >
                    <p className="relative shrink-0 text-[#2563eb]" data-node-id="233:3785">
                      01
                    </p>
                    <p
                      className="relative text-[#0f172a]"
                      data-node-id="233:3786"
                    >
                      Preserial Stock Creation
                    </p>
                  </div>
                </div>
                <div
                  className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0"
                  data-node-id="233:3787"
                >
                  <div
                    className="content-stretch flex flex-col h-[36px] items-start pt-[12px] relative shrink-0 w-[1120px]"
                    data-node-id="233:3788"
                    data-name="Paragraph"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[24px] relative shrink-0 text-[#475569] text-[16px] whitespace-nowrap"
                      data-node-id="233:3789"
                    >
                      Serial label generation, printing and verification.
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="content-stretch flex flex-col items-start relative shrink-0 w-[1120px]"
                data-node-id="233:3791"
                data-name="Container"
              >
                <div
                  className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                  data-node-id="233:3792"
                  data-name="Container"
                >
                  <p
                    className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                    data-node-id="233:3793"
                  >
                    01
                  </p>
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0"
                    data-node-id="233:3794"
                    data-name="Text"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#475569] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                      data-node-id="233:3795"
                    >
                      The operational challenge
                    </p>
                  </div>
                </div>
                <div
                  className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full"
                  data-node-id="233:3796"
                  data-name="Article:margin"
                >
                  <div
                    className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start px-[32px] py-[28px] relative rounded-[12px] shrink-0 w-full"
                    data-node-id="233:3797"
                    data-name="Article"
                  >
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                      data-node-id="233:3798"
                      data-name="Heading 3"
                    >
                      <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                        <span className="leading-[28px] text-[20px]">
                          Preparing serialized labels for physical components
                        </span>
                      </li>
                    </div>
                    <div
                      className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[15px] items-start leading-[23px] pt-[20px] relative shrink-0 text-[#64748b] text-[15px]"
                      data-node-id="233:3800"
                      data-name="Paragraph:margin"
                    >
                      <p className="relative shrink-0 w-[980px]" data-node-id="233:3801">
                        Generating a label does not guarantee that its physical print is readable or correctly associated with a component.
                      </p>
                      <p className="relative shrink-0 w-[980px]" data-node-id="233:3802">
                        Operators need to distinguish labels that have been generated, printed and successfully verified.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="content-stretch flex flex-col items-start relative shrink-0 w-[1120px]"
                data-node-id="233:3803"
                data-name="Container"
              >
                <div
                  className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                  data-node-id="233:3804"
                  data-name="Container"
                >
                  <p
                    className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                    data-node-id="233:3805"
                  >
                    02
                  </p>
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0"
                    data-node-id="233:3806"
                    data-name="Text"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#475569] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                      data-node-id="233:3807"
                    >
                      Core workflow
                    </p>
                  </div>
                </div>
                <WorkflowScanner screens={preserialScreens} onPreview={setPreview} />
              </div>
              <div
                className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full"
                data-node-id="233:3850"
              >
                <div
                  className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start px-[28px] py-[24px] relative rounded-[10px] shrink-0 w-full"
                  data-node-id="233:3851"
                  data-name="Article"
                >
                  <div
                    className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                    data-node-id="233:3852"
                    data-name="Text"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                      data-node-id="233:3853"
                    >
                      03
                    </p>
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0"
                      data-node-id="233:3854"
                      data-name="Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#475569] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                        data-node-id="233:3855"
                      >
                        Design decision
                      </p>
                    </div>
                  </div>
                  <div
                    className="content-stretch flex flex-col items-start pt-[20px] relative shrink-0 w-[492px]"
                    data-node-id="233:3856"
                    data-name="Heading 4"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[24px] relative shrink-0 text-[#0f172a] text-[17px] whitespace-nowrap"
                      data-node-id="233:3857"
                    >Printing and verification are separate states.</p>
                  </div>
                  <div
                    className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-start leading-[22px] pt-[15px] relative shrink-0 text-[#64748b] text-[14px] w-full"
                    data-node-id="233:3858"
                    data-name="Paragraph"
                  >
                    <p className="relative shrink-0 w-full" data-node-id="233:3859">
                      The interface separates printing progress from physical label verification, making it clear which stage of the operation has been completed.
                    </p>
                  </div>
                </div>
                <div
                  className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                  data-node-id="233:3861"
                  data-name="Container:margin"
                >
                  <div
                    className="bg-[#eff6ff] border border-[#2563eb] border-solid content-stretch flex flex-col items-start px-[28px] py-[24px] relative rounded-[10px] shrink-0 w-full"
                    data-node-id="233:3862"
                    data-name="Container"
                  >
                    <div
                      className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                      data-node-id="233:3863"
                      data-name="Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                        data-node-id="233:3864"
                      >
                        04
                      </p>
                      <div
                        className="content-stretch flex flex-col items-start relative shrink-0"
                        data-node-id="233:3865"
                        data-name="Text"
                      >
                        <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                          <span className="leading-[18px] text-[12px]">
                            Handling exceptions
                          </span>
                        </li>
                      </div>
                    </div>
                    <div
                      className="content-stretch flex gap-[16px] items-start pt-[21px] relative shrink-0 w-[1062px]"
                      data-node-id="233:3867"
                      data-name="Container"
                    >
                      <div
                        className="bg-[#dbeafe] grid grid-cols-[_42px] grid-rows-[_42px] relative rounded-[10px] shrink-0 size-[42px]"
                        data-node-id="233:3868"
                        data-name="Text"
                      >
                        <div
                          className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[24px]"
                          data-node-id="233:3869"
                          data-name="image 25 [Vectorized]"
                        >
                          <img
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src={imgImage25Vectorized}
                          />
                        </div>
                      </div>
                      <div
                        className="content-stretch flex flex-col items-start relative shrink-0 w-[960px]"
                        data-node-id="233:3872"
                        data-name="Container"
                      >
                        <div
                          className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                          data-node-id="233:3873"
                          data-name="Heading 3"
                        >
                          <p
                            className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[24px] relative shrink-0 text-[#0f172a] text-[17px] whitespace-nowrap"
                            data-node-id="233:3874"
                          >
                            Make incomplete verification visible.
                          </p>
                        </div>
                        <div
                          className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-start leading-[22px] max-w-[960px] pt-[15px] relative shrink-0 text-[#64748b] text-[14px] w-[960px]"
                          data-node-id="233:3875"
                          data-name="Paragraph"
                        >
                          <p className="relative shrink-0 w-[960px]" data-node-id="233:3876">
                            Verification counters and scanned serial details make batch progress visible.
                          </p>
                          <p className="relative shrink-0 w-[960px]" data-node-id="233:3877">
                            The interface surfaces serial conflicts so operators can identify labels that require attention before completing the operation.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="bg-white content-stretch flex flex-col items-center relative shrink-0 w-full"
            data-node-id="233:3878"
            data-name="Section"
          >
            <div
              className="content-stretch flex flex-col gap-[48px] items-start pb-[80px] pt-[64px] relative shrink-0 w-[1120px]"
              data-node-id="233:3879"
              data-name="Container"
            >
              <div
                className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                data-node-id="233:3880"
                data-name="Header"
              >
                <div
                  className="bg-[#e2e8f0] h-px relative shrink-0 w-full"
                  data-node-id="233:3881"
                  data-name="Container"
                />
                <div
                  className="content-stretch flex flex-col items-start pt-[30px] relative shrink-0 w-full"
                  data-node-id="233:3882"
                  data-name="Heading 2:margin"
                >
                  <div
                    className="[word-break:break-word] content-stretch flex font-['Geist:SemiBold'] font-[650] gap-[14px] h-[42px] items-start leading-[42px] relative shrink-0 text-[32px] tracking-[-0.64px] w-full whitespace-nowrap"
                    data-node-id="233:3883"
                    data-name="Heading 2"
                  >
                    <p className="relative shrink-0 text-[#2563eb]" data-node-id="233:3884">
                      02
                    </p>
                    <p
                      className="relative text-[#0f172a]"
                      data-node-id="233:3885"
                    >
                      Kanban Classic
                    </p>
                  </div>
                </div>
                <div
                  className="content-stretch flex flex-col h-[36px] items-start pt-[12px] relative shrink-0 w-[1120px]"
                  data-node-id="233:3886"
                  data-name="Paragraph"
                >
                  <p
                    className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[24px] relative shrink-0 text-[#64748b] text-[16px] whitespace-nowrap"
                    data-node-id="233:3887"
                  >
                    Scan-driven production-line replenishment.
                  </p>
                </div>
              </div>
              <div
                className="content-stretch flex flex-col items-start relative shrink-0 w-[1120px]"
                data-node-id="233:3888"
                data-name="Container"
              >
                <div
                  className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                  data-node-id="233:3889"
                  data-name="Container"
                >
                  <p
                    className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                    data-node-id="233:3890"
                  >
                    01
                  </p>
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0"
                    data-node-id="233:3891"
                    data-name="Text"
                  >
                    <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                      <span className="leading-[18px] text-[12px]">Operational context</span>
                    </li>
                  </div>
                </div>
                <div
                  className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full"
                  data-node-id="233:3893"
                  data-name="Article:margin"
                >
                  <div
                    className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start px-[32px] py-[28px] relative rounded-[12px] shrink-0 w-full"
                    data-node-id="233:3894"
                    data-name="Article"
                  >
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                      data-node-id="233:3895"
                      data-name="Heading 3"
                    >
                      <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                        <span className="leading-[28px] text-[20px]">
                          Replenishment depends on the correct Kanban card
                        </span>
                      </li>
                    </div>
                    <div
                      className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-start leading-[23px] pt-[20px] relative shrink-0 text-[#64748b] text-[15px]"
                      data-node-id="233:3897"
                      data-name="Paragraph:margin"
                    >
                      <p className="relative shrink-0 w-[980px]" data-node-id="233:3898">
                        Operators need to request material replenishment with minimal manual input.
                      </p>
                      <p className="relative shrink-0 w-[980px]" data-node-id="233:3899">
                        Processing a Kanban card assigned to another work centre can create an incorrect replenishment request.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="content-stretch flex flex-col items-start relative shrink-0 w-[1120px]"
                data-node-id="233:3900"
                data-name="Container"
              >
                <div
                  className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                  data-node-id="233:3901"
                  data-name="Container"
                >
                  <p
                    className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                    data-node-id="233:3902"
                  >
                    02
                  </p>
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0"
                    data-node-id="233:3903"
                    data-name="Text"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#475569] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                      data-node-id="233:3904"
                    >
                      Core workflow
                    </p>
                  </div>
                </div>
                <WorkflowScanner screens={kanbanScreens} onPreview={setPreview} />
              </div>
              <div
                className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full"
                data-node-id="233:3937"
              >
                <div
                  className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start px-[28px] py-[24px] relative rounded-[10px] shrink-0 w-full"
                  data-node-id="233:3938"
                  data-name="Article"
                >
                  <div
                    className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                    data-node-id="233:3939"
                    data-name="Text"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                      data-node-id="233:3940"
                    >
                      03
                    </p>
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0"
                      data-node-id="233:3941"
                      data-name="Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#475569] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                        data-node-id="233:3942"
                      >
                        Design decision
                      </p>
                    </div>
                  </div>
                  <div
                    className="content-stretch flex flex-col items-start pt-[20px] relative shrink-0 w-[492px]"
                    data-node-id="233:3943"
                    data-name="Heading 4"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[24px] relative shrink-0 text-[#0f172a] text-[17px] whitespace-nowrap"
                      data-node-id="233:3944"
                    >
                      The barcode is the input. Validation determines the outcome.
                    </p>
                  </div>
                  <div
                    className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-start leading-[22px] pt-[15px] relative shrink-0 text-[#64748b] text-[14px] w-full"
                    data-node-id="233:3945"
                    data-name="Paragraph"
                  >
                    <p className="relative shrink-0 w-full" data-node-id="233:3946">
                      The interface prioritises scanning over manual data entry.
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="233:3947">
                      Distinct confirmation and exception states communicate the result of the operation.
                    </p>
                  </div>
                </div>
                <div
                  className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                  data-node-id="233:3948"
                  data-name="Container:margin"
                >
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                    data-node-id="233:3949"
                    data-name="Container"
                  >
                    <div
                      className="bg-white border-[#a855f7] border-b border-l-3 border-r border-solid border-t content-stretch flex flex-col items-start px-[28px] py-[24px] relative rounded-[10px] shrink-0 w-full"
                      data-node-id="233:3950"
                      data-name="Article"
                    >
                      <div
                        className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                        data-node-id="233:3951"
                        data-name="Text"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#0d9488] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                          data-node-id="233:3952"
                        >
                          04
                        </p>
                        <div
                          className="content-stretch flex flex-col items-start relative shrink-0"
                          data-node-id="233:3953"
                          data-name="Text"
                        >
                          <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                            <span className="leading-[18px] text-[12px]">Scanner Feedback</span>
                          </li>
                        </div>
                      </div>
                      <div
                        className="content-stretch flex flex-col items-start pt-[20px] relative shrink-0 w-[492px]"
                        data-node-id="233:3955"
                        data-name="Heading 3"
                      >
                        <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                          <span className="leading-[24px] text-[17px]">
                            Feedback beyond the screen.
                          </span>
                        </li>
                      </div>
                      <div
                        className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-start max-w-[960px] pt-[15px] relative shrink-0 text-[#475569] text-[14px] w-[960px]"
                        data-node-id="233:3957"
                        data-name="Paragraph"
                      >
                        <p
                          className="leading-[22px] relative shrink-0 w-[960px]"
                          data-node-id="233:3958"
                        >
                          The scanning interaction was supported by three feedback channels on the
                          Zebra TC52/TC57 handheld device:
                        </p>
                        <ul
                          className="block leading-[0] list-disc relative shrink-0 w-[960px]"
                          data-node-id="233:3959"
                        >
                          <li className="leading-[22px] mb-0 ms-[21px]">
                            <span className="[word-break:break-word] font-['Geist:Bold'] font-bold">
                              Audio:
                            </span>
                            {` A beep provides audible confirmation.`}
                          </li>
                          <li className="leading-[22px] mb-0 ms-[21px]">
                            <span className="[word-break:break-word] font-['Geist:Bold'] font-bold">
                              Haptic:
                            </span>
                            {` Vibration provides tactile feedback.`}
                          </li>
                          <li className="leading-[22px] ms-[21px]">
                            <span className="[word-break:break-word] font-['Geist:Bold'] font-bold">
                              LED:
                            </span>
                            {` A visual indicator confirms the scan.`}
                          </li>
                        </ul>
                        <p
                          className="leading-[22px] relative shrink-0 w-[960px]"
                          data-node-id="233:3960"
                        >
                          These reinforce barcode capture without requiring the operator to rely solely on the screen.
                        </p>
                        <p
                          className="leading-[22px] relative shrink-0 w-[960px]"
                          data-node-id="233:3961"
                        >
                          The application separately communicates whether the replenishment request is valid.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                  data-node-id="233:3962"
                  data-name="Container:margin"
                >
                  <div
                    className="bg-[#eff6ff] border border-[#2563eb] border-solid content-stretch flex flex-col items-start px-[28px] py-[24px] relative rounded-[10px] shrink-0 w-full"
                    data-node-id="233:3963"
                    data-name="Container"
                  >
                    <div
                      className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                      data-node-id="233:3964"
                      data-name="Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                        data-node-id="233:3965"
                      >
                        05
                      </p>
                      <div
                        className="content-stretch flex flex-col items-start relative shrink-0"
                        data-node-id="233:3966"
                        data-name="Text"
                      >
                        <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                          <span className="leading-[18px] text-[12px]">
                            Validation and Recovery
                          </span>
                        </li>
                      </div>
                    </div>
                    <div
                      className="content-stretch flex gap-[16px] items-start pt-[21px] relative shrink-0 w-[1062px]"
                      data-node-id="233:3968"
                      data-name="Container"
                    >
                      <div
                        className="bg-[#dbeafe] grid grid-cols-[_42px] grid-rows-[_42px] relative rounded-[10px] shrink-0 size-[42px]"
                        data-node-id="233:3969"
                        data-name="Text"
                      >
                        <div
                          className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[24px]"
                          data-node-id="233:3970"
                          data-name="image 26 [Vectorized]"
                        >
                          <img
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src={imgImage26Vectorized}
                          />
                        </div>
                      </div>
                      <div
                        className="content-stretch flex flex-col items-start relative shrink-0 w-[960px]"
                        data-node-id="233:3975"
                        data-name="Container"
                      >
                        <div
                          className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                          data-node-id="233:3976"
                          data-name="Heading 3"
                        >
                          <p
                            className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[24px] relative shrink-0 text-[#0f172a] text-[17px] whitespace-nowrap"
                            data-node-id="233:3977"
                          >
                            A recognised barcode is not necessarily a valid operation.
                          </p>
                        </div>
                        <div
                          className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-start leading-[22px] max-w-[960px] pt-[15px] relative shrink-0 text-[#475569] text-[14px] w-[960px]"
                          data-node-id="233:3978"
                          data-name="Paragraph"
                        >
                          <p className="relative shrink-0 w-[960px]" data-node-id="233:3979">
                            The scanned card must belong to the expected work centre.
                          </p>
                          <p
                            className="relative shrink-0 w-[960px]"
                            data-node-id="233:3980"
                          >When a Kanban card belongs to another work centre, the interface displays both the expected and scanned assignments, explains the mismatch and provides a recovery path.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="bg-white content-stretch flex flex-col items-center relative shrink-0 w-full"
            data-node-id="233:3981"
            data-name="Section"
          >
            <div
              className="content-stretch flex flex-col gap-[48px] items-start pb-[80px] pt-[64px] relative shrink-0 w-[1120px]"
              data-node-id="233:3982"
              data-name="Container"
            >
              <div
                className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                data-node-id="233:3983"
                data-name="Header"
              >
                <div
                  className="bg-[#e2e8f0] h-px relative shrink-0 w-full"
                  data-node-id="233:3984"
                  data-name="Container"
                />
                <div
                  className="content-stretch flex flex-col items-start pt-[30px] relative shrink-0 w-full"
                  data-node-id="233:3985"
                  data-name="Heading 2:margin"
                >
                  <div
                    className="[word-break:break-word] content-stretch flex font-['Geist:SemiBold'] font-[650] gap-[14px] h-[42px] items-start leading-[42px] relative shrink-0 text-[32px] tracking-[-0.64px] w-full whitespace-nowrap"
                    data-node-id="233:3986"
                    data-name="Heading 2"
                  >
                    <p className="relative shrink-0 text-[#2563eb]" data-node-id="233:3987">
                      03
                    </p>
                    <p
                      className="relative text-[#0f172a]"
                      data-node-id="233:3988"
                    >
                      Close Truck
                    </p>
                  </div>
                </div>
                <div
                  className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0"
                  data-node-id="233:3989"
                >
                  <div
                    className="content-stretch flex flex-col h-[36px] items-start pt-[10px] relative shrink-0 w-[1120px]"
                    data-node-id="233:3990"
                    data-name="Paragraph"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[24px] relative shrink-0 text-[#475569] text-[16px] whitespace-nowrap"
                      data-node-id="233:3991"
                    >
                      Outbound pallet verification and shipment closure.
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="content-stretch flex flex-col items-start relative shrink-0 w-[1120px]"
                data-node-id="233:3995"
                data-name="Container"
              >
                <div
                  className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                  data-node-id="233:3996"
                  data-name="Container"
                >
                  <p
                    className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                    data-node-id="233:3997"
                  >
                    01
                  </p>
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0"
                    data-node-id="233:3998"
                    data-name="Text"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#475569] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                      data-node-id="233:3999"
                    >
                      The operational challenge
                    </p>
                  </div>
                </div>
                <div
                  className="content-stretch flex flex-col items-start pt-[18px] relative shrink-0 w-full"
                  data-node-id="233:4000"
                  data-name="Article:margin"
                >
                  <div
                    className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start px-[32px] py-[28px] relative rounded-[12px] shrink-0 w-full"
                    data-node-id="233:4001"
                    data-name="Article"
                  >
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                      data-node-id="233:4002"
                      data-name="Heading 3"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[28px] relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap"
                        data-node-id="233:4003"
                      >
                        Keep shipment loading accurate
                      </p>
                    </div>
                    <div
                      className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[15px] items-start leading-[23px] pt-[20px] relative shrink-0 text-[#64748b] text-[15px]"
                      data-node-id="233:4004"
                      data-name="Paragraph:margin"
                    >
                      <p className="relative shrink-0 w-[980px]" data-node-id="233:4005">
                        Dock coordinators repeatedly scan pallets during loading while ensuring that each pallet belongs to the intended shipment.
                      </p>
                      <p className="relative shrink-0 w-[980px]" data-node-id="233:4006">
                        The interaction needs to accommodate repetitive scanning without making final shipment closure accidental.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="content-stretch flex flex-col items-start relative shrink-0 w-[1120px]"
                data-node-id="233:4007"
                data-name="Container"
              >
                <div
                  className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                  data-node-id="233:4008"
                  data-name="Container"
                >
                  <p
                    className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                    data-node-id="233:4009"
                  >
                    02
                  </p>
                  <div
                    className="content-stretch flex flex-col items-start relative shrink-0"
                    data-node-id="233:4010"
                    data-name="Text"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#475569] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                      data-node-id="233:4011"
                    >
                      Core workflow
                    </p>
                  </div>
                </div>
                <WorkflowScanner screens={closeTruckScreens} onPreview={setPreview} />
              </div>
              <div
                className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full"
                data-node-id="233:4054"
              >
                <div
                  className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start px-[28px] py-[24px] relative rounded-[10px] shrink-0 w-full"
                  data-node-id="233:4055"
                  data-name="Article"
                >
                  <div
                    className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                    data-node-id="233:4056"
                    data-name="Text"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                      data-node-id="233:4057"
                    >
                      03
                    </p>
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0"
                      data-node-id="233:4058"
                      data-name="Text"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#475569] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                        data-node-id="233:4059"
                      >
                        Design decision
                      </p>
                    </div>
                  </div>
                  <div
                    className="content-stretch flex flex-col items-start pt-[20px] relative shrink-0 w-[492px]"
                    data-node-id="233:4060"
                    data-name="Heading 4"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[24px] relative shrink-0 text-[#0f172a] text-[17px] whitespace-nowrap"
                      data-node-id="233:4061"
                    >Fast for repetition. Deliberate for commitment.</p>
                  </div>
                  <div
                    className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-start leading-[22px] pt-[15px] relative shrink-0 text-[#64748b] text-[14px] w-full"
                    data-node-id="233:4062"
                    data-name="Paragraph"
                  >
                    <p className="relative shrink-0 w-full" data-node-id="233:4063">
                      Pallet scanning supports repeated interactions, while shipment closure uses a press-and-hold confirmation.
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="233:4064">
                      The hold adds a deliberate confirmation step before the shipment closes.
                    </p>
                  </div>
                </div>
                <div
                  className="bg-[#eff6ff] border border-[#2563eb] border-solid content-stretch flex flex-col items-start px-[28px] py-[24px] relative rounded-[10px] shrink-0 w-full"
                  data-node-id="233:4065"
                  data-name="Container"
                >
                  <div
                    className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                    data-node-id="233:4066"
                    data-name="Text"
                  >
                    <p
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-[650] leading-[18px] relative shrink-0 text-[#2563eb] text-[12px] tracking-[0.96px] uppercase whitespace-nowrap"
                      data-node-id="233:4067"
                    >
                      05
                    </p>
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0"
                      data-node-id="233:4068"
                      data-name="Text"
                    >
                      <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                        <span className="leading-[18px] text-[12px]">Validation and Recovery</span>
                      </li>
                    </div>
                  </div>
                  <div
                    className="content-stretch flex gap-[16px] items-start pt-[21px] relative shrink-0 w-[1062px]"
                    data-node-id="233:4070"
                    data-name="Container"
                  >
                    <div
                      className="bg-[#dbeafe] grid grid-cols-[_42px] grid-rows-[_42px] relative rounded-[10px] shrink-0 size-[42px]"
                      data-node-id="233:4071"
                      data-name="Text"
                    >
                      <div
                        className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[24px]"
                        data-node-id="233:4072"
                        data-name="image 26 [Vectorized]"
                      >
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={imgImage26Vectorized}
                        />
                      </div>
                    </div>
                    <div
                      className="content-stretch flex flex-col items-start relative shrink-0 w-[960px]"
                      data-node-id="233:4077"
                      data-name="Container"
                    >
                      <div
                        className="content-stretch flex flex-col items-start relative shrink-0 w-full"
                        data-node-id="233:4078"
                        data-name="Heading 3"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[24px] relative shrink-0 text-[#0f172a] text-[17px] whitespace-nowrap"
                          data-node-id="233:4079"
                        >
                          Make assignment conflicts actionable.
                        </p>
                      </div>
                      <div
                        className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-start leading-[22px] max-w-[960px] pt-[15px] relative shrink-0 text-[#475569] text-[14px] w-[960px]"
                        data-node-id="233:4080"
                        data-name="Paragraph"
                      >
                        <p className="relative shrink-0 w-[960px]" data-node-id="233:4081">
                          A pallet scanned during loading must belong to the shipment being
                          prepared.
                        </p>
                        <p
                          className="relative shrink-0 w-[960px]"
                          data-node-id="233:4082"
                        >When a pallet belongs to another dock, the interface displays its assigned destination alongside the current dock, blocks the incorrect operation and communicates the available next steps.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="bg-white content-stretch flex flex-col items-center relative shrink-0 w-full"
            data-node-id="233:4125"
            data-name="Section"
          >
            <div
              className="content-stretch flex flex-col items-start pb-[80px] pt-[20px] relative shrink-0 w-[1120px]"
              data-node-id="233:4126"
              data-name="Container"
            >
              <div
                className="bg-[#e2e8f0] h-px relative shrink-0 w-full"
                data-node-id="233:4127"
                data-name="Container"
              />
              <div
                className="content-stretch flex flex-col items-start pt-[24px] relative shrink-0 w-full"
                data-node-id="233:4128"
                data-name="Container:margin"
              >
                <div
                  className="[word-break:break-word] font-['Geist:SemiBold'] h-[18px] relative shrink-0 uppercase w-full whitespace-nowrap"
                  data-node-id="233:4129"
                  data-name="Container"
                >
                  <p
                    className="absolute font-[650] leading-[18px] left-0 text-[#2563eb] text-[14px] top-0 tracking-[2.8px]"
                    data-node-id="233:4130"
                  >
                    Beyond the featured workflows
                  </p>
                  <p
                    className="absolute font-semibold leading-[16px] left-[155.08px] text-[#475569] text-[12px] top-[2px] tracking-[1.5px]"
                    data-node-id="233:4131"
                  >
                    Eight workflows within one operational system.
                  </p>
                </div>
              </div>
              <div
                className="content-stretch flex flex-col items-start pt-[24px] relative shrink-0 w-full"
                data-node-id="233:4132"
                data-name="Container:margin"
              >
                <div
                  className="gap-x-[12px] gap-y-[12px] grid grid-cols-[_____214.40px_214.40px_214.40px_214.40px_214.40px] grid-rows-[_160px] relative shrink-0 w-full"
                  data-node-id="233:4133"
                  data-name="Container"
                >
                  <div
                    className="bg-[#f8fafc] border border-[#e2e8f0] border-solid col-1 content-stretch flex flex-col items-start justify-self-stretch min-h-[160px] p-[20px] relative rounded-[12px] row-1 self-stretch shrink-0"
                    data-node-id="233:4134"
                    data-name="Article"
                  >
                    <div
                      className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                      data-node-id="233:4135"
                      data-name="Container"
                    >
                      <div
                        className="bg-[#0d9488] relative rounded-[3px] shrink-0 size-[6px]"
                        data-node-id="233:4136"
                        data-name="Italic Text"
                      />
                      <div
                        className="content-stretch flex flex-col h-[20px] items-start overflow-clip relative shrink-0 w-[129.938px]"
                        data-node-id="233:4137"
                        data-name="Heading 3"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[#0f172a] text-[14px] whitespace-nowrap"
                          data-node-id="233:4138"
                        >
                          Component Reintro
                        </p>
                      </div>
                    </div>
                    <div
                      className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-[172.398px]"
                      data-node-id="233:4139"
                      data-name="Paragraph"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#64748b] text-[14px] w-[173px]"
                        data-node-id="233:4140"
                      >
                        Returning components to usable inventory.
                      </p>
                    </div>
                  </div>
                  <div
                    className="bg-[#f8fafc] border border-[#e2e8f0] border-solid col-2 content-stretch flex flex-col items-start justify-self-stretch min-h-[160px] p-[20px] relative rounded-[12px] row-1 self-stretch shrink-0"
                    data-node-id="233:4141"
                    data-name="Article"
                  >
                    <div
                      className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                      data-node-id="233:4142"
                      data-name="Container"
                    >
                      <div
                        className="bg-[#0d9488] relative rounded-[3px] shrink-0 size-[6px]"
                        data-node-id="233:4143"
                        data-name="Italic Text"
                      />
                      <div
                        className="content-stretch flex flex-col h-[20px] items-start overflow-clip relative shrink-0 w-[132.555px]"
                        data-node-id="233:4144"
                        data-name="Heading 3"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[#0f172a] text-[14px] whitespace-nowrap"
                          data-node-id="233:4145"
                        >
                          Move to Warehouse
                        </p>
                      </div>
                    </div>
                    <div
                      className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-[172.398px]"
                      data-node-id="233:4146"
                      data-name="Paragraph"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#64748b] text-[14px] w-[173px]"
                        data-node-id="233:4147"
                      >
                        Relocating materials into warehouse storage.
                      </p>
                    </div>
                  </div>
                  <div
                    className="bg-[#f8fafc] border border-[#e2e8f0] border-solid col-3 content-stretch flex flex-col items-start justify-self-stretch min-h-[160px] p-[20px] relative rounded-[12px] row-1 self-stretch shrink-0"
                    data-node-id="233:4148"
                    data-name="Article"
                  >
                    <div
                      className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                      data-node-id="233:4149"
                      data-name="Container"
                    >
                      <div
                        className="bg-[#0d9488] relative rounded-[3px] shrink-0 size-[6px]"
                        data-node-id="233:4150"
                        data-name="Italic Text"
                      />
                      <div
                        className="content-stretch flex flex-col h-[20px] items-start overflow-clip relative shrink-0 w-[116.586px]"
                        data-node-id="233:4151"
                        data-name="Heading 3"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[#0f172a] text-[14px] whitespace-nowrap"
                          data-node-id="233:4152"
                        >
                          Close the Picking
                        </p>
                      </div>
                    </div>
                    <div
                      className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-[172.398px]"
                      data-node-id="233:4153"
                      data-name="Paragraph"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#64748b] text-[14px] w-[173px]"
                        data-node-id="233:4154"
                      >
                        Verifying and completing picking operations.
                      </p>
                    </div>
                  </div>
                  <div
                    className="bg-[#f8fafc] border border-[#e2e8f0] border-solid col-4 content-stretch flex flex-col items-start justify-self-stretch min-h-[160px] p-[20px] relative rounded-[12px] row-1 self-stretch shrink-0"
                    data-node-id="233:4155"
                    data-name="Article"
                  >
                    <div
                      className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                      data-node-id="233:4156"
                      data-name="Container"
                    >
                      <div
                        className="bg-[#0d9488] relative rounded-[3px] shrink-0 size-[6px]"
                        data-node-id="233:4157"
                        data-name="Italic Text"
                      />
                      <div
                        className="content-stretch flex flex-col h-[20px] items-start overflow-clip relative shrink-0 w-[108.516px]"
                        data-node-id="233:4158"
                        data-name="Heading 3"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[#0f172a] text-[14px] whitespace-nowrap"
                          data-node-id="233:4159"
                        >
                          Transfer Picking
                        </p>
                      </div>
                    </div>
                    <div
                      className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-[172.398px]"
                      data-node-id="233:4160"
                      data-name="Paragraph"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#64748b] text-[14px] w-[173px]"
                        data-node-id="233:4161"
                      >
                        Managing material transfers between stations.
                      </p>
                    </div>
                  </div>
                  <div
                    className="bg-[#f8fafc] border border-[#e2e8f0] border-solid col-5 content-stretch flex flex-col items-start justify-self-stretch min-h-[160px] p-[20px] relative rounded-[12px] row-1 self-stretch shrink-0"
                    data-node-id="233:4162"
                    data-name="Article"
                  >
                    <div
                      className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                      data-node-id="233:4163"
                      data-name="Container"
                    >
                      <div
                        className="bg-[#0d9488] relative rounded-[3px] shrink-0 size-[6px]"
                        data-node-id="233:4164"
                        data-name="Italic Text"
                      />
                      <div
                        className="content-stretch flex flex-col h-[20px] items-start overflow-clip relative shrink-0 w-[79.109px]"
                        data-node-id="233:4165"
                        data-name="Heading 3"
                      >
                        <p
                          className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[#0f172a] text-[14px] whitespace-nowrap"
                          data-node-id="233:4166"
                        >
                          Quick Move
                        </p>
                      </div>
                    </div>
                    <div
                      className="content-stretch flex flex-col items-start pt-[12px] relative shrink-0 w-[172.398px]"
                      data-node-id="233:4167"
                      data-name="Paragraph"
                    >
                      <p
                        className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#64748b] text-[14px] w-[173px]"
                        data-node-id="233:4168"
                      >
                        Supporting scan-driven inventory relocation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="bg-white content-stretch flex flex-col items-center overflow-clip relative shrink-0 w-[1512px]"
            data-node-id="233:4169"
            data-name="Extending the design system with variables and tokens"
          >
            <div
              className="content-stretch flex flex-col gap-[36px] items-start overflow-clip pt-[64px] relative shrink-0 w-[1120px]"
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
                  className="font-['Geist:Regular'] font-normal leading-[23px] min-w-full relative shrink-0 text-[#64748b] text-[15px] w-[min-content]"
                  data-node-id="233:4177"
                >
                  The project had an established design system, but shared visual properties weren't organised through Figma variables.
                </p>
                <p
                  className="font-['Geist:Regular'] font-normal leading-[23px] min-w-full relative shrink-0 text-[#64748b] text-[15px] w-[min-content]"
                  data-node-id="233:4179"
                >
                  I introduced reusable variables and tokens for colour, spacing, typography, corner radius and effects, allowing shared design values to be managed centrally without changing the existing visual language.
                </p>
              </div>
            </div>
          </div>
          <div
            className="bg-white content-stretch flex flex-col items-center overflow-clip relative shrink-0 w-[1512px]"
            data-node-id="233:4219"
            data-name="Collaboration and implementation"
          >
            <div
              className="content-stretch flex flex-col gap-[36px] items-start overflow-clip pt-[40px] relative shrink-0 w-[1120px]"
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
                <p className="font-['Geist:Regular'] leading-[23px] text-[15px] text-[#64748b]">
                  I worked directly with client stakeholders to clarify operational requirements and with developers to define scanning behaviour, validation states and recovery paths.
                </p>
                <p className="font-['Geist:Regular'] leading-[23px] text-[15px] text-[#64748b]">
                  The interfaces were subsequently implemented in the client's warehouse management application.
                </p>
              </div>
            </div>
          </div>
          <div
            className="bg-white content-stretch flex flex-col items-center overflow-clip relative shrink-0 w-[1512px]"
            data-node-id="233:4248"
            data-name="Outcome and reflection"
          >
            <div
              className="content-stretch flex flex-col gap-[36px] items-start overflow-clip pb-[80px] pt-[40px] relative shrink-0 w-[1120px]"
              data-node-id="233:4249"
              data-name="08 — Outcome and reflection — reading column"
            >
              <div
                className="bg-[#e2e8f0] h-px relative shrink-0 w-[1120px]"
                data-node-id="233:4250"
                data-name="Section divider"
              />
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-[1120px]"
                data-node-id="233:4251"
                data-name="Section introduction"
              >
                <div
                  className="content-stretch flex font-['Geist:SemiBold'] font-[650] gap-[14px] items-start leading-[42px] overflow-clip relative shrink-0 text-[32px] tracking-[-0.64px] w-[1120px]"
                  data-node-id="233:4252"
                  data-name="Section heading"
                >
                  <p
                    className="flex-[1_0_0] min-w-px relative text-[#0f172a]"
                    data-node-id="233:4254"
                  >
                    Project outcomes
                  </p>
                </div>
                <p
                  className="font-['Geist:SemiBold'] font-semibold leading-[24px] min-w-full relative shrink-0 text-[#475569] text-[17px] w-[min-content]"
                  data-node-id="233:4255"
                >
                  Delivering operational interfaces within an established product
                </p>
                <p
                  className="font-['Geist:Regular'] font-normal leading-[23px] min-w-full relative shrink-0 text-[#64748b] text-[15px] w-[min-content]"
                  data-node-id="233:4256"
                >
                  The project gave me the opportunity to contribute to an ongoing enterprise
                  product, working across multiple warehouse operations and taking assigned
                  workflows from interface design through implementation.
                </p>
              </div>
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[18px] items-start overflow-clip relative shrink-0 w-[1120px]"
                data-node-id="233:4257"
                data-name="Delivery outcomes"
              >
                <div
                  className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-[1120px]"
                  data-node-id="233:4259"
                  data-name="Delivery outcome cards"
                >
                  <div
                    className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[12px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[10px] shrink-0 w-[552px]"
                    data-node-id="233:4260"
                    data-name="Designed operational workflows"
                  >
                    <p
                      className="font-['Geist:SemiBold'] font-semibold leading-[24px] relative shrink-0 text-[#0f172a] text-[17px] w-full"
                      data-node-id="233:4261"
                    >
                      8 operational workflows
                    </p>
                    <p
                      className="font-['Geist:Regular'] font-normal leading-[23px] relative shrink-0 text-[#475569] text-[15px] w-full"
                      data-node-id="233:4262"
                    >
                      Designed interfaces across inventory, replenishment, movement and dispatch operations.
                    </p>
                  </div>
                  <div
                    className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[12px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[10px] shrink-0 w-[552px]"
                    data-node-id="233:4263"
                    data-name="Implemented in the client product"
                  >
                    <p
                      className="font-['Geist:SemiBold'] font-semibold leading-[24px] relative shrink-0 text-[#0f172a] text-[17px] w-full"
                      data-node-id="233:4264"
                    >
                      Implemented application
                    </p>
                    <p
                      className="font-['Geist:Regular'] font-normal leading-[23px] relative shrink-0 text-[#475569] text-[15px] w-full"
                      data-node-id="233:4265"
                    >Delivered designs for use in the client's warehouse management product.</p>
                  </div>
                </div>
                <div
                  className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-[1120px]"
                  data-node-id="233:4266"
                  data-name="Delivery outcome cards"
                >
                  <div
                    className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[12px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[10px] shrink-0 w-[552px]"
                    data-node-id="233:4267"
                    data-name="Extended the existing design system"
                  >
                    <p
                      className="font-['Geist:SemiBold'] font-semibold leading-[24px] relative shrink-0 text-[#0f172a] text-[17px] w-full"
                      data-node-id="233:4268"
                    >
                      Extended design system
                    </p>
                    <p
                      className="font-['Geist:Regular'] font-normal leading-[23px] relative shrink-0 text-[#475569] text-[15px] w-full"
                      data-node-id="233:4269"
                    >
                      Introduced reusable variables and tokens within the existing design foundations.
                    </p>
                  </div>
                  <div
                    className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[12px] items-start overflow-clip px-[28px] py-[24px] relative rounded-[10px] shrink-0 w-[552px]"
                    data-node-id="233:4270"
                    data-name="Stakeholder and developer collaboration"
                  >
                    <p
                      className="font-['Geist:SemiBold'] font-semibold leading-[24px] relative shrink-0 text-[#0f172a] text-[17px] w-full"
                      data-node-id="233:4271"
                    >
                      Stakeholder and developer collaboration
                    </p>
                    <p
                      className="font-['Geist:Regular'] font-normal leading-[23px] relative shrink-0 text-[#475569] text-[15px] w-full"
                      data-node-id="233:4272"
                    >
                      Worked directly with client stakeholders and developers to clarify
                      requirements and support the translation of designs into the implemented
                      product.
                    </p>
                  </div>
                </div>
              </div>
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
                      className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[20px] relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap"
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
                      className="[word-break:break-word] font-['Geist:SemiBold'] font-semibold leading-[20px] relative shrink-0 text-[#64748b] text-[13px] uppercase whitespace-nowrap"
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
                    className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[18px] relative shrink-0 text-[#64748b] text-[13px] whitespace-nowrap"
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
