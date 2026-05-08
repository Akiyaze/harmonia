import React, { useState, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router';
import svgPaths from "../SampleRequestForm-2-1/svg-2w7h6octbr";
import { supabase } from '../../lib/supabaseClient';

type FormState = {
  companyName: string;
  contactName: string;
  businessType: string;
  email: string;
  phone: string;
  requireQuotation: boolean;
  isSubmitting: boolean;
};

type FormContextType = {
  form: FormState;
  setField: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
};

const FormContext = React.createContext<FormContextType>({
  form: {
    companyName: '',
    contactName: '',
    businessType: '',
    email: '',
    phone: '',
    requireQuotation: false,
    isSubmitting: false,
  },
  setField: () => {},
});

function AmbientBackgroundElement() {
  return <div className="absolute inset-[0_0_31.5px_0] opacity-40" data-name="Ambient Background Element" />;
}

function Container1() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.9999 14.9999">
        <g id="Container">
          <path d={svgPaths.p18e37e00} fill="var(--fill-0, #903F00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link() {
  const navigate = useNavigate();
  return (
    <button 
      onClick={() => navigate(-1)}
      className="bg-transparent border-none cursor-pointer content-stretch flex gap-[7.99px] items-center relative shrink-0 hover:opacity-80 transition-opacity" 
      data-name="Link"
    >
      <Container1 />
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[14px] text-center tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">Return to the previous step</p>
      </div>
    </button>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[512px] pt-[16px] relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[36px] text-center tracking-[-0.72px] w-full">
        <p className="leading-[45px]">Complete your sample request</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[448px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[18px] text-center w-[218px]">
        <p className="leading-[29.25px]">Book your tasting pass and apply for specific imported products for your next purchasing plan.</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Link />
      <Heading />
      <Container2 />
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-col h-[229px] items-start relative shrink-0 w-full" data-name="Header">
      <Container />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[9px] relative shrink-0 w-full" data-name="Heading 2">
      <div aria-hidden="true" className="absolute border-[#e9e8e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">Business identity</p>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Label">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] tracking-[0.6px] uppercase w-full">
        <p className="leading-[16px]">Company name</p>
      </div>
    </div>
  );
}

function Container4() {
  const { form, setField } = useContext(FormContext);
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip pb-[2px] pt-px relative rounded-[inherit] size-full">
        <input 
          required 
          placeholder="For example: Prosperity Foods"
          className="bg-transparent border-none outline-none font-['PingFang_SC:Medium',sans-serif] text-[#1a1c1a] text-[18px] w-full placeholder:text-[#9ca3af]"
          value={form.companyName}
          onChange={(e) => setField('companyName', e.target.value)}
        />
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="relative shrink-0 w-full" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip pb-[11px] pt-[10px] relative rounded-[inherit] size-full">
        <Container4 />
      </div>
      <div aria-hidden="true" className="absolute border-[#ddc1b3] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function InputGroup() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[2px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Input Group">
      <Label />
      <Input />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Label">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] tracking-[0.6px] uppercase w-full">
        <p className="leading-[16px]">Primary contact</p>
      </div>
    </div>
  );
}

function Container5() {
  const { form, setField } = useContext(FormContext);
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip pb-[2px] pt-px relative rounded-[inherit] size-full">
        <input 
          required 
          placeholder="Surname and first name"
          className="bg-transparent border-none outline-none font-['PingFang_SC:Medium',sans-serif] text-[#1a1c1a] text-[18px] w-full placeholder:text-[#9ca3af]"
          value={form.contactName}
          onChange={(e) => setField('contactName', e.target.value)}
        />
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip pb-[11px] pt-[10px] relative rounded-[inherit] size-full">
        <Container5 />
      </div>
      <div aria-hidden="true" className="absolute border-[#ddc1b3] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function InputGroup1() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[2px] items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Input Group">
      <Label1 />
      <Input1 />
    </div>
  );
}

function Container3() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[auto_auto] relative shrink-0 w-full" data-name="Container">
      <InputGroup />
      <InputGroup1 />
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Label">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] tracking-[0.6px] uppercase w-full">
        <p className="leading-[16px]">Type of business</p>
      </div>
    </div>
  );
}

function Svg() {
  return (
    <div className="relative shrink-0 size-[24px] pointer-events-none" data-name="SVG">
      <svg className="absolute block inset-0 size-full mx-[-18px] my-[0px]" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d="M7.2 9.6L12 14.4L16.8 9.6" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
      </svg>
    </div>
  );
}

function ImageClip() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start justify-center overflow-clip pl-[244px] pr-[8px] py-[12px] pointer-events-none" data-name="image clip">
      <Svg />
    </div>
  );
}

function Container7() {
  const { form, setField } = useContext(FormContext);
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-name="Container">
      <select 
        required
        value={form.businessType}
        onChange={(e) => setField('businessType', e.target.value)}
        className="bg-transparent appearance-none border-none outline-none font-['PingFang_SC:Medium',sans-serif] text-[#1a1c1a] text-[16px] w-full cursor-pointer pr-8"
      >
        <option value="" disabled hidden className="text-[#9ca3af]">Select category...</option>
        <option value="retail">Retail</option>
        <option value="wholesale">Wholesale</option>
        <option value="hospitality">Hospitality / Restaurant</option>
      </select>
    </div>
  );
}

function Options() {
  return (
    <div className="bg-[#f4f3f1] relative rounded-[2px] shrink-0 w-full" data-name="Options">
      <div className="flex flex-row items-center justify-center size-full relative">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[12px] relative size-full">
          <Container7 />
          <ImageClip />
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Options />
    </div>
  );
}

function Dropdown() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start pt-[16px] relative shrink-0 w-full" data-name="Dropdown">
      <Label2 />
      <Container6 />
    </div>
  );
}

function Section1Identity() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Section 1: Identity">
      <Heading1 />
      <Container3 />
      <Dropdown />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[9px] relative shrink-0 w-full" data-name="Heading 2">
      <div aria-hidden="true" className="absolute border-[#e9e8e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">Direct contact details</p>
      </div>
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Label">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] tracking-[0.6px] uppercase w-full">
        <p className="leading-[16px]">Professional email</p>
      </div>
    </div>
  );
}

function Container10() {
  const { form, setField } = useContext(FormContext);
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <input 
          required 
          type="email"
          placeholder="name@company.com"
          className="bg-transparent border-none outline-none font-['PingFang_SC:Medium',sans-serif] text-[#1a1c1a] text-[18px] w-full placeholder:text-[#9ca3af]"
          value={form.email}
          onChange={(e) => setField('email', e.target.value)}
        />
      </div>
    </div>
  );
}

function Input2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip pb-[13px] pt-[11px] relative rounded-[inherit] size-full">
        <Container10 />
      </div>
      <div aria-hidden="true" className="absolute border-[#ddc1b3] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container9() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[2px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <Label3 />
      <Input2 />
    </div>
  );
}

function Label4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Label">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] tracking-[0.6px] uppercase w-full">
        <p className="leading-[16px]">Phone number</p>
      </div>
    </div>
  );
}

function Container12() {
  const { form, setField } = useContext(FormContext);
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <input 
          required 
          type="tel"
          placeholder="+1 (555) 000-0000"
          className="bg-transparent border-none outline-none font-['PingFang_SC:Medium',sans-serif] text-[#1a1c1a] text-[18px] w-full placeholder:text-[#9ca3af]"
          value={form.phone}
          onChange={(e) => setField('phone', e.target.value)}
        />
      </div>
    </div>
  );
}

function Input3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip pb-[13px] pt-[11px] relative rounded-[inherit] size-full">
        <Container12 />
      </div>
      <div aria-hidden="true" className="absolute border-[#ddc1b3] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container11() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[2px] items-start justify-self-stretch relative row-2 self-start shrink-0" data-name="Container">
      <Label4 />
      <Input3 />
    </div>
  );
}

function Container8() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[auto_auto] relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <Container11 />
    </div>
  );
}

function Section2ContactInfo() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start py-[16px] relative shrink-0 w-full" data-name="Section 2: Contact Info">
      <Heading2 />
      <Container8 />
    </div>
  );
}

function Container13({ isChecked }: { isChecked?: boolean }) {
  return (
    <div className="content-stretch flex h-[24px] items-center relative shrink-0" data-name="Container">
      <div className={`relative rounded-[2px] shrink-0 size-[20px] ${isChecked ? 'bg-[#903F00]' : 'bg-white'}`} data-name="Input">
        <div aria-hidden="true" className={`absolute border ${isChecked ? 'border-[#903F00]' : 'border-[#ddc1b3]'} border-solid inset-0 pointer-events-none rounded-[2px]`} />
        {isChecked && (
          <svg className="absolute inset-0 size-full p-[3px]" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        )}
      </div>
    </div>
  );
}

function Label5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Label">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[16px] w-full">
        <p className="leading-[24px]">Require a formal quotation</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.625px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] w-full">
        <p className="leading-[22.75px]">Please check this box if you need detailed pricing information and wholesale quantity suggestions.</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2.875px] items-start min-w-px relative" data-name="Container">
      <Label5 />
      <Container15 />
    </div>
  );
}

function Section3Preferences() {
  const { form, setField } = useContext(FormContext);
  return (
    <div 
      className="bg-[#f4f3f1] relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[#ecebea] transition-colors" 
      data-name="Section 3: Preferences"
      onClick={() => setField('requireQuotation', !form.requireQuotation)}
    >
      <div className="content-stretch flex gap-[16px] items-start p-[24px] relative size-full">
        <Container13 isChecked={form.requireQuotation} />
        <Container14 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="max-w-[320px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center max-w-[inherit] px-[6px] relative size-full">
        <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] text-center w-[264px]">
          <p className="leading-[19.5px]">Submitting indicates your agreement to our review process, which typically takes 24-48 hours.</p>
        </div>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0 size-[12.5px] ml-1.5" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.4999 12.4999">
        <g id="Container">
          <path d={svgPaths.p1b303e00} fill="var(--fill-0, #FFF1EB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  const { form } = useContext(FormContext);
  return (
    <button type="submit" disabled={form.isSubmitting} className="relative rounded-[2px] shadow-[0px_4px_14px_0px_rgba(180,83,9,0.2)] shrink-0 w-full border-none cursor-pointer hover:opacity-95 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed" style={{ backgroundImage: "linear-gradient(169.33deg, rgb(144, 63, 0) 0%, rgb(180, 83, 9) 100%)" }} data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center justify-center px-[32px] py-[16px] relative size-full">
          <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#fff1eb] text-[14px] text-center tracking-[0.7px] uppercase whitespace-nowrap">
            <p className="leading-[20px]">{form.isSubmitting ? 'Submitting...' : 'Submit '}</p>
          </div>
          <Container17 />
        </div>
      </div>
    </button>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex flex-col items-center justify-between pt-[33px] relative shrink-0 w-full" data-name="Actions">
      <div aria-hidden="true" className="absolute border-[#e9e8e5] border-solid border-t inset-0 pointer-events-none" />
      <Container16 />
      <div className="h-6" />
      <Button />
    </div>
  );
}

function Form() {
  const navigate = useNavigate();
  const { form, setField } = useContext(FormContext);
  return (
    <form 
      className="relative shrink-0 w-full" 
      data-name="Form"
      onSubmit={async (e) => {
        e.preventDefault();
        setField('isSubmitting', true);
        try {
          const { error } = await supabase.from('sample_requests').insert({
            company_name: form.companyName,
            contact_name: form.contactName,
            business_type: form.businessType,
            email: form.email,
            phone: form.phone,
            require_quotation: form.requireQuotation,
          });
          if (error) {
            console.error('Failed to submit sample request:', error);
            return;
          }
          navigate('/request/success');
        } catch (err) {
          console.error('Failed to submit sample request:', err);
        } finally {
          setField('isSubmitting', false);
        }
      }}
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[40px] items-start relative size-full">
        <Section1Identity />
        <Section2ContactInfo />
        <Section3Preferences />
        <Actions />
      </div>
    </form>
  );
}

function FormCanvas() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Form Canvas">
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_12px_40px_0px_rgba(86,67,56,0.05)]" />
      <div className="content-stretch flex flex-col items-start pb-[49px] pt-[33px] px-[33px] relative size-full">
        <Form />
      </div>
    </div>
  );
}

function MainContainer() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start max-w-[672px] relative shrink-0 w-full" data-name="Main Container">
      <Header />
      <FormCanvas />
    </div>
  );
}

export default function SampleRequestForm() {
  const [form, setForm] = useState<FormState>({
    companyName: '',
    contactName: '',
    businessType: '',
    email: '',
    phone: '',
    requireQuotation: false,
    isSubmitting: false,
  });
  const setField = useCallback(<K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  }, []);
  return (
    <FormContext.Provider value={{ form, setField }}>
      <div className="content-stretch flex flex-col items-center justify-start pb-[61px] pt-[48px] px-[24px] relative min-h-screen w-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(250, 249, 246) 0%, rgb(250, 249, 246) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Sample Request Form">
        <AmbientBackgroundElement />
        <MainContainer />
      </div>
    </FormContext.Provider>
  );
}
