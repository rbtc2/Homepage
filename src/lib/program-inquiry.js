const MAX_INQUIRY_MESSAGE = 2_000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isInquiryEmail(value) {
  return EMAIL_RE.test(value);
}

export function inquiryMessage(value) {
  return String(value ?? '').replace(/\r\n/g, '\n').trim().slice(0, MAX_INQUIRY_MESSAGE);
}

export function buildInquiryMail({
  receivedAt,
  locale,
  organization,
  name,
  email,
  phone,
  message,
}) {
  const subject = `[프로그램 문의] ${organization || name}`.slice(0, 120);
  return {
    subject,
    text: [
      '홈페이지에서 프로그램 문의가 전달되었습니다.',
      '',
      `전달 시각: ${receivedAt}`,
      `언어: ${locale === 'en' ? 'English' : '한국어'}`,
      `이름: ${name}`,
      `이메일: ${email}`,
      `연락처: ${phone || '없음'}`,
      `기업·기관·단체명: ${organization || '없음'}`,
      '',
      '문의 내용',
      message,
    ].join('\n'),
  };
}
