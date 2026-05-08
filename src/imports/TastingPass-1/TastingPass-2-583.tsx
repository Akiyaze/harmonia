import React, { useContext } from 'react';
import svgPaths from "./svg-agchusdr46";
import imgSubtleBackgroundTextureImage from "./aafe53ab728a492ae5e7ab6181d4f279663e23c6.png";
import imgQrCode from "./aeb56c6f4ba89d93ea02c98d0ff6abbfc9f788d4.png";
import { useTastingPass } from '../../lib/hooks';
import type { TastingPassData } from '../../lib/types';

type PassContextType = {
  pass: TastingPassData | null;
};

const PassContext = React.createContext<PassContextType>({ pass: null });

function Container1() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Container">
          <path d={svgPaths.pf059c0} fill="var(--fill-0, #CCA730)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f4f3f1] relative rounded-[12px] shrink-0 w-[96px]" data-name="Background+Border">
      <div className="content-stretch flex items-center justify-center overflow-clip px-px py-[24px] relative rounded-[inherit] size-full">
        <Container1 />
        <div className="absolute bg-[rgba(255,224,136,0.1)] blur-[12px] inset-px" data-name="Overlay+Blur" />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[30px] text-center tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[36px]">Application confirmed</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[384px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[16px] text-center w-[286px]">
        <p className="leading-[26px]">We have received your inquiry. Our curatorial team will provide you with personalised follow-up service within 24 hours.</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading />
      <Container3 />
    </div>
  );
}

function SuccessHeader() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-center relative shrink-0 w-full" data-name="Success Header">
      <BackgroundBorder />
      <Container2 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[20px] tracking-[2px] whitespace-nowrap">
        <p className="leading-[28px]">HARMONIA</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cca730] text-[10px] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">Exclusive tasting pass</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[142px]" data-name="Container">
      <Heading1 />
      <Container6 />
    </div>
  );
}

function Branding() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Branding">
      <Container5 />
      <div className="relative shrink-0 size-[20px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <path d={svgPaths.p8f89580} fill="var(--fill-0, #DDC1B3)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function QrCode() {
  const { pass } = useContext(PassContext);
  return (
    <div className="mix-blend-multiply relative rounded-[2px] shrink-0 size-[192px]" data-name="QR Code">
      <div aria-hidden="true" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none rounded-[2px]">
        <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden rounded-[2px]">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={pass?.qr_code_url || imgQrCode} />
        </div>
        <div className="absolute bg-clip-padding bg-white border-0 border-[transparent] border-solid inset-0 mix-blend-saturation rounded-[2px]" />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-[#faf9f6] content-stretch flex flex-col items-start p-[17px] relative rounded-[4px] shrink-0" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <QrCode />
      <div className="absolute left-[9px] size-[16px] top-[9px]" data-name="Corner markers for 'scanner' feel">
        <div aria-hidden="true" className="absolute border-[#cca730] border-l-2 border-solid border-t-2 inset-0 pointer-events-none" />
      </div>
      <div className="absolute right-[9px] size-[16px] top-[9px]" data-name="Border">
        <div aria-hidden="true" className="absolute border-[#cca730] border-r-2 border-solid border-t-2 inset-0 pointer-events-none" />
      </div>
      <div className="absolute bottom-[9px] left-[9px] size-[16px]" data-name="Border">
        <div aria-hidden="true" className="absolute border-[#cca730] border-b-2 border-l-2 border-solid inset-0 pointer-events-none" />
      </div>
      <div className="absolute bottom-[9px] right-[9px] size-[16px]" data-name="Border">
        <div aria-hidden="true" className="absolute border-[#cca730] border-b-2 border-r-2 border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function QrCodeAreaSimulated() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px relative w-full" data-name="QR Code Area (Simulated)">
      <BackgroundBorderShadow />
    </div>
  );
}

function QrCodeAreaSimulatedMargin() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="QR Code Area (Simulated):margin">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center py-[32px] relative size-full">
          <QrCodeAreaSimulated />
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[20px]">Please show this code to the booth staff</p>
      </div>
    </div>
  );
}

function Container8() {
  const { pass } = useContext(PassContext);
  const validUntil = pass?.valid_until ? new Date(pass.valid_until).getFullYear() : 2026;
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#897267] text-[12px] text-center tracking-[1.2px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">Valid for the {validUntil} exhibition</p>
      </div>
    </div>
  );
}

function Instructions() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Instructions">
      <Container7 />
      <Container8 />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute content-stretch flex flex-col inset-px items-start justify-between p-[32px]" data-name="Container">
      <Branding />
      <QrCodeAreaSimulatedMargin />
      <Instructions />
    </div>
  );
}

function ThePass() {
  return (
    <div className="aspect-[4/5] bg-white relative rounded-[8px] shrink-0 w-full" data-name="The Pass">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute inset-px mix-blend-multiply opacity-10" data-name="Subtle background texture/image">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-full left-[-12.57%] max-w-none top-0 w-[125.14%]" src={imgSubtleBackgroundTextureImage} />
          </div>
        </div>
        <Container4 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_12px_40px_0px_rgba(86,67,56,0.08)]" />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#b45309] relative rounded-[2px] shadow-[0px_12px_40px_0px_rgba(86,67,56,0.08)] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[32px] py-[12px] relative size-full">
          <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#fff1eb] text-[16px] text-center whitespace-nowrap">
            <p className="leading-[24px]">Completed</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionArea() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[24px] relative shrink-0 w-full" data-name="Action Area">
      <Button />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start max-w-[512px] relative shrink-0 w-full" data-name="Container">
      <SuccessHeader />
      <ThePass />
      <ActionArea />
    </div>
  );
}

export default function TastingPass() {
  const { pass } = useTastingPass();
  return (
    <PassContext.Provider value={{ pass }}>
      <div className="content-stretch flex flex-col items-center justify-center px-[16px] py-[50.25px] relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(250, 249, 246) 0%, rgb(250, 249, 246) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Tasting Pass">
        <Container />
      </div>
    </PassContext.Provider>
  );
}