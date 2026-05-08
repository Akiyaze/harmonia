import React, { useContext } from 'react';
import svgPaths from "./svg-zfy2s9pjsw";
import imgProfile from "./da2b33ad9316e601d87eeff98368a05f59e5ad53.png";
import img8C8F3Ebc66Ae7A192E799B89F41B47Ac1 from "./0efb61497a378431ddbd20711e5f8beb62444d69.png";
import imgImage5 from "./adc8d5a8896734f520d652b27ade6f92df02c0a3.png";
import imgImage8 from "./a4ac2f5413f5809c6a39af34c4cc0fb20e738e9b.png";
import imgGlobalBuyerProfile from "./74f71b26c7887ef3ebcb263a78dc7f5504794003.png";
import { useProfile, useTastingPass } from '../../lib/hooks';
import type { Profile as ProfileType, TastingPassData } from '../../lib/types';

type ProfileContextType = {
  profile: ProfileType | null;
  pass: TastingPassData | null;
};

const ProfileContext = React.createContext<ProfileContextType>({ profile: null, pass: null });

function Profile() {
  const { profile } = useContext(ProfileContext);
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Profile">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={profile?.avatar_url || imgProfile} />
      </div>
    </div>
  );
}

function OverlayShadow() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[12px] shadow-[0px_12px_40px_0px_rgba(86,67,56,0.08)] shrink-0 size-[96px]" data-name="Overlay+Shadow">
      <Profile />
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[12.25px] relative shrink-0 w-[12.833px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 12.25">
        <g id="Container">
          <path d={svgPaths.p3b404880} fill="var(--fill-0, #903F00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  const { profile } = useContext(ProfileContext);
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">
          <p className="leading-[16px]">{profile?.role || 'Account Manager'}</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f4f3f1] content-stretch flex gap-[8px] items-center px-[13px] py-[5px] relative rounded-[12px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Container1 />
      <Container2 />
    </div>
  );
}

function Heading() {
  const { profile } = useContext(ProfileContext);
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[30px] tracking-[-0.75px] whitespace-nowrap">
        <p className="leading-[36px]">{profile?.name || 'Li ZiYANG'}</p>
      </div>
    </div>
  );
}

function Container3() {
  const { profile } = useContext(ProfileContext);
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[16px] whitespace-nowrap">
        <p className="leading-[26px]">{profile?.bio || 'Be a good person'}</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Container">
      <BackgroundBorder />
      <Heading />
      <Container3 />
    </div>
  );
}

function SectionProfileStatus() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="Section - Profile & Status">
      <OverlayShadow />
      <Container />
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[24px] w-full">
          <p className="leading-[32px]">My Tasting Pass</p>
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] whitespace-nowrap">
          <p className="leading-[20px]">Pass Number</p>
        </div>
      </div>
    </div>
  );
}

function Container6() {
  const { pass } = useContext(ProfileContext);
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">{pass?.pass_number || 'HM-8842-VX'}</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex items-center justify-between pb-[17px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(221,193,179,0.2)] border-b border-solid inset-0 pointer-events-none" />
      <Container5 />
      <Container6 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Valid until</p>
      </div>
    </div>
  );
}

function Container9() {
  const { pass } = useContext(ProfileContext);
  const validUntil = pass?.valid_until
    ? new Date(pass.valid_until).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : '30 November 2026';
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">{validUntil}</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container8 />
      <Container9 />
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative size-full">
        <HorizontalBorder />
        <Container7 />
      </div>
    </div>
  );
}

function SectionPassCard() {
  return (
    <div className="bg-white relative rounded-[8px] shadow-[0px_0px_4px_1px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="Section - Pass Card">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full">
          <Heading1 />
          <div className="h-[166px] relative shrink-0 w-[277px]" data-name="8c8f3ebc66ae7a192e799b89f41b47ac 1">
            <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[265.3%] left-[-28.92%] max-w-none top-[-91.85%] w-[295.55%]" src={img8C8F3Ebc66Ae7A192E799B89F41B47Ac1} />
            </div>
          </div>
          <Container4 />
        </div>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[20px] w-full">
        <p className="leading-[28px]">Recommended Products</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[64px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[inherit] size-full">
        <div className="h-[64px] relative shrink-0 w-full" data-name="image 5">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgImage5} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[18px] w-full">
        <p className="leading-[28px]">Amber Soft Braised Meat Slices</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] w-full">
        <p className="leading-[20px]">Hot Selling Exports</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading3 />
        <Container13 />
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[12px] relative shrink-0 w-[7.4px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.4 12">
        <g id="Container">
          <path d={svgPaths.p28c84800} fill="var(--fill-0, #897267)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function AppointmentCard() {
  return (
    <div className="bg-[#f4f3f1] col-1 h-[149px] justify-self-stretch relative rounded-[4px] row-1 shrink-0" data-name="Appointment Card">
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[4px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[24px] items-center p-[25px] relative size-full">
          <Container11 />
          <Container12 />
          <Container14 />
        </div>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[64px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[inherit] size-full">
        <div className="h-[67px] relative shrink-0 w-full" data-name="image 8">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[143.88%] left-0 max-w-none top-[-42.35%] w-full" src={imgImage8} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[18px] w-full">
        <p className="leading-[28px]">Lotus Root Slices</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] w-full">
        <p className="leading-[20px]">High Approval Rate</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading4 />
        <Container17 />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[12px] relative shrink-0 w-[7.4px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.4 12">
        <g id="Container">
          <path d={svgPaths.p28c84800} fill="var(--fill-0, #897267)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function AppointmentCard1() {
  return (
    <div className="bg-[#f4f3f1] col-1 h-[149px] justify-self-stretch relative rounded-[4px] row-2 shrink-0" data-name="Appointment Card">
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[4px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[24px] items-center p-[25px] relative size-full">
          <Container15 />
          <Container16 />
          <Container18 />
        </div>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[__149px_149px] relative shrink-0 w-full" data-name="Container">
      <AppointmentCard />
      <AppointmentCard1 />
    </div>
  );
}

function SectionUpcomingAppointments() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Section - Upcoming Appointments">
      <Heading2 />
      <Container10 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[18px] text-center whitespace-nowrap">
          <p className="leading-[28px]">Need help?</p>
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[80px] max-w-[448px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center max-w-[inherit] relative size-full">
        <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] text-center w-full">
          <p className="leading-[20px] mb-0">Your dedicated account manager is always ready to assist you,</p>
          <p className="leading-[20px]">ensuring your exhibition experience is flawless.</p>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="relative rounded-[2px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#903f00] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[25px] py-[9px] relative size-full">
        <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[14px] text-center whitespace-nowrap">
          <p className="leading-[20px]">Contact Dedicated Customer Service</p>
        </div>
      </div>
    </div>
  );
}

function SectionHelpSupport() {
  return (
    <div className="bg-[#efeeeb] relative rounded-[8px] shrink-0 w-full" data-name="Section - Help & Support">
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center p-[33px] relative size-full">
          <div className="h-[22.5px] relative shrink-0 w-[25px]" data-name="Icon">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 22.5">
              <path d={svgPaths.p1ced0116} fill="var(--fill-0, #903F00)" id="Icon" />
            </svg>
          </div>
          <Heading5 />
          <Container19 />
          <Button />
        </div>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[12px] relative shrink-0 w-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 12">
        <g id="Container">
          <path d={svgPaths.p2bce57c0} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex items-center justify-center relative size-[40px]" data-name="Button">
      <Container20 />
    </div>
  );
}

function ButtonCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start justify-center py-[13px] relative shrink-0" data-name="Button:css-transform">
      <div className="flex items-center justify-center relative shrink-0 size-[38px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Button1 />
        </div>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Alibaba_PuHuiTi:Heavy',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white tracking-[1px] whitespace-nowrap">
        <p className="leading-[28px]">HARMONIA</p>
      </div>
    </div>
  );
}

function GlobalBuyerProfile() {
  return (
    <div className="relative shrink-0 size-[46.316px]" data-name="Global Buyer Profile">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[2.5%] max-w-none size-[95%] top-[2.5%]" src={imgGlobalBuyerProfile} />
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#e9e8e5] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] size-[40px]" data-name="Background">
      <GlobalBuyerProfile />
    </div>
  );
}

function BackgroundCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start justify-center py-[13px] relative shrink-0" data-name="Background:css-transform">
      <div className="flex items-center justify-center relative shrink-0 size-[38px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Background />
        </div>
      </div>
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="absolute backdrop-blur-[12px] bg-[#903f00] content-stretch flex h-[64px] items-center justify-between left-0 pl-[25px] pr-[25.02px] top-0 w-[390px]" data-name="Header - TopAppBar">
      <ButtonCssTransform />
      <Container21 />
      <BackgroundCssTransform />
    </div>
  );
}

function Main() {
  return (
    <div className="h-[1584px] max-w-[1280px] relative shrink-0 w-full" data-name="Main">
      <div className="content-stretch flex flex-col gap-[48px] items-start max-w-[inherit] pt-[112px] px-[24px] relative size-full">
        <SectionProfileStatus />
        <SectionPassCard />
        <SectionUpcomingAppointments />
        <SectionHelpSupport />
        <HeaderTopAppBar />
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="h-[22px] relative shrink-0 w-[18px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 22">
        <g id="Margin">
          <path d={svgPaths.p20793584} fill="var(--fill-0, #564338)" fillOpacity="0.6" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(86,67,56,0.6)] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[normal]">theme</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[48px] top-[calc(50%+0.5px)]" data-name="Link">
      <Margin />
      <Container22 />
    </div>
  );
}

function Margin1() {
  return (
    <div className="h-[16.364px] relative shrink-0 w-[18px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 16.3636">
        <g id="Margin">
          <path d={svgPaths.p2889b5c0} fill="var(--fill-0, #988C84)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col h-[17.273px] items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] h-[17.273px] justify-center leading-[0] not-italic relative shrink-0 text-[#988c84] text-[12px] tracking-[0.5px] uppercase w-[34.545px]">
        <p className="leading-[17px]">SORT</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col gap-[0.364px] h-[33.636px] items-center justify-center relative" data-name="Link">
      <Margin1 />
      <Container23 />
    </div>
  );
}

function Margin2() {
  return (
    <div className="h-[24px] relative shrink-0 w-[16px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 24">
        <g id="Margin">
          <path d={svgPaths.pc679c40} fill="var(--fill-0, #564338)" fillOpacity="0.6" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(86,67,56,0.6)] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[17px]">REQUEST</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[220px] top-[calc(50%-0.5px)]" data-name="Link">
      <Margin2 />
      <Container24 />
    </div>
  );
}

function Margin3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Margin">
          <path d={svgPaths.p12995800} fill="var(--fill-0, #B45309)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b45309] text-[12px] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[17px]">ME</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[322px] top-[calc(50%-0.5px)]" data-name="Link">
      <Margin3 />
      <Container25 />
    </div>
  );
}

function BottomNavBarMobile() {
  return (
    <div className="backdrop-blur-[8px] bg-[rgba(250,249,246,0.9)] h-[80px] relative shrink-0 w-[390px]" data-name="BottomNavBar (Mobile)">
      <div aria-hidden="true" className="absolute border-[rgba(180,83,9,0.1)] border-solid border-t inset-0 pointer-events-none shadow-[0px_-4px_20px_0px_rgba(86,67,56,0.05)]" />
      <Link />
      <div className="-translate-y-1/2 absolute flex h-[37px] items-center justify-center left-[135px] top-[calc(50%+1.5px)] w-[38px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "40" } as React.CSSProperties}>
        <div className="flex-none scale-x-[110.00000000000001%] scale-y-[110.00000000000001%]">
          <Link1 />
        </div>
      </div>
      <Link2 />
      <Link3 />
    </div>
  );
}

export default function Component() {
  const { profile } = useProfile();
  const { pass } = useTastingPass();
  return (
    <ProfileContext.Provider value={{ profile, pass }}>
      <div className="content-stretch flex flex-col items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(250, 249, 246) 0%, rgb(250, 249, 246) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="我的通行证">
        <Main />
        <BottomNavBarMobile />
      </div>
    </ProfileContext.Provider>
  );
}