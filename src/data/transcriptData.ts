import { StudentInfo, AcademicYearData } from '../types';

export const STUDENT_INFO: StudentInfo = {
	name: 'John Doe',
	studentId: '20210045',
	dateOfAdmission: 'Sept 01, 2021',
	documentNo: 'AR-2024-8842',
	dateIssued: 'Oct 12, 2024',
	program: 'DIPLOMA IN COMPUTER SCIENCE (INFORMATION TECHNOLOGY)',
	avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDJi641JS7MpZ_LVhWdeFB1EXF9l199wk6EATT49DDEtL0SHVDihDEhOmIWxrWuFZFc7zgZkbmTrrKTjBJL3eSFm4C2zuE6jObR2otF6QNuNaHkWWMfKEMWC3pswWqJJJTgyJZA-kujtA-MMhdwzN3vBis_uFdjJFUpRuiidriJcE2bnfzj5VFSms4OemaOgDxZX_0w4jywKaVYHEsrhg7jrTZ_wwE5A5THPxhTtQ8aE0piOvRpIKKkqStKGdXho8rlEGgoaza3U4'
};

export const ACADEMIC_YEARS: AcademicYearData[] = [
	{
		id: 'year-2018',
		yearName: 'Academic Year 2018',
		label: 'Academic Year 2018',
		iconName: 'calendar_today',
		semesters: [
			{
				id: 'sem-2018-1',
				title: 'Academic Year 2018-2019 | Semester 1',
				status: 'COMPLETED',
				courses: [
					{ code: 'DDWC1243', subjectDescription: 'Digital Logic', grade: 'B', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'DDWC1573', subjectDescription: 'Programming Fundamental', grade: 'A-', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'DDWC1683', subjectDescription: 'Introduction to Computer Science', grade: 'A', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'DDWS1013', subjectDescription: 'Mathematics for Computer Science', grade: 'A', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'UHAS1172', subjectDescription: 'Malaysia Dynamic', grade: 'B', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 2.0, points: 12.0 },
					{ code: 'ULAB1032', subjectDescription: 'Introductory Academic English', grade: 'B+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 2.0, points: 12.0 },
				],
				semesterTotals: { credit: 16.0, points: 72.0 },
				semesterGpa: 3.54,
				cumulativeGpa: 3.54
			},
			{
				id: 'sem-2018-2',
				title: 'Academic Year 2018-2019 | Semester 2',
				status: 'COMPLETED',
				courses: [
					{ code: 'DDWC1223', subjectDescription: 'Computer Organization & Assembly Language', grade: 'B+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'DDWC1603', subjectDescription: 'C++ Programming', grade: 'A+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'DDWC1673', subjectDescription: 'Data Communications and Networking', grade: 'C+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'DDWC1693', subjectDescription: 'Discrete Mathematics', grade: 'A', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'UICD1032', subjectDescription: 'Science, Technology and Mankid', grade: 'A-', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 2.0, points: 12.0 },
					{ code: 'ULAB1042', subjectDescription: 'Intermediate Academic English', grade: 'A-', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 2.0, points: 12.0 },
				],
				semesterTotals: { credit: 16.0, points: 72.0 },
				semesterGpa: 3.48,
				cumulativeGpa: 3.51
			}
		]
	},
	{
		id: 'year-2019',
		yearName: 'Academic Year 2019',
		label: 'Academic Year 2019',
		iconName: 'calendar_today',
		semesters: [
			{
				id: 'sem-2019-1',
				title: 'Academic Year 2019-2020 | Semester I',
				status: 'COMPLETED',
				courses: [
					{ code: 'DDWC2453', subjectDescription: 'System Analysis & Design Method', grade: 'B+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 16.0 },
					{ code: 'DDWC2623', subjectDescription: 'Object Oriented Programming using JAVA', grade: 'A', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 16.0 },
					{ code: 'DDWC2663', subjectDescription: 'Operating Systems', grade: 'A-', gradeBadgeClass: 'text-secondary bg-secondary-container border-secondary', credit: 3.0, points: 9.9 },
					{ code: 'DDWC2733', subjectDescription: 'Data Structures & Algorithms', grade: 'A', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'DDWS1313', subjectDescription: 'Statistics', grade: 'A-', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 2.0, points: 12.0 },
					{ code: 'ULAB2222', subjectDescription: 'Communication skills', grade: 'A', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 2.0, points: 12.0 },
				],
				semesterTotals: { credit: 17.0, points: 53.9 },
				semesterGpa: 3.77,
				cumulativeGpa: 3.6
			},
			{
				id: 'sem-2019-2',
				title: 'Academic Year 2019-2020 | Semester II',
				status: 'COMPLETED',
				courses: [
					{ code: 'DDWC2483', subjectDescription: 'Database', grade: 'A+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 14.8 },
					{ code: 'DDWC2713', subjectDescription: 'Mobile Programming', grade: 'A+', gradeBadgeClass: 'text-secondary bg-secondary-container border-secondary', credit: 3.0, points: 9.0 },
					{ code: 'DDWC2743', subjectDescription: 'Software Engineering', grade: 'A+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'DDWC2703', subjectDescription: 'Web Programming', grade: 'A+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'UKQR2082', subjectDescription: 'Pembangunan Karater dan Etika Sosial', grade: 'A+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 2.0, points: 12.0 },
				],
				semesterTotals: { credit: 14.0, points: 47.8 },
				semesterGpa: 4.0,
				cumulativeGpa: 3.69
			}
		]
	},
	{
		id: 'year-2020',
		yearName: 'Academic Year 2020',
		label: 'Academic Year 2020',
		iconName: 'calendar_today',
		semesters: [
			{
				id: 'sem-2020-1',
				title: 'Academic Year 2020-2021 | Semester I',
				status: 'COMPLETED',
				courses: [
					{ code: 'DDWC2653', subjectDescription: 'VB.Net Programming', grade: 'A', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 16.0 },
					{ code: 'DDWC3333', subjectDescription: 'Computer Hardware Management & Services', grade: 'A+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'DDWC3343', subjectDescription: 'Computer Security', grade: 'A', gradeBadgeClass: 'text-secondary bg-secondary-container border-secondary', credit: 3.0, points: 13.2 },
					{ code: 'DDWC3723', subjectDescription: 'Software Development', grade: 'A', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 11.1 },
					{ code: 'DDWZ2753', subjectDescription: 'User Interface', grade: 'A-', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 11.1 },
				],
				semesterTotals: { credit: 15.0, points: 52.3 },
				semesterGpa: 3.93,
				cumulativeGpa: 3.74
			},
			{
				id: 'sem-2020-2',
				title: 'Academic Year 2020-2021 | Semester II',
				status: 'COMPLETED',
				courses: [
					{ code: 'DDWC3908', subjectDescription: 'Industrial Training', grade: 'HL', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 8.0, points: 14.8 },
					{ code: 'DDWC3914', subjectDescription: 'Industrial Training Report', grade: 'A', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 4.0, points: 12.0 },
				],
				semesterTotals: { credit: 12.0, points: 50.8 },
				semesterGpa: 4.00,
				cumulativeGpa: 3.75
			}
		]
	},
	{
		id: 'year-2021',
		yearName: 'Academic Year 2021',
		label: 'Academic Year 2021',
		iconName: 'calendar_today',
		semesters: [
			{
				id: 'sem-2021-1',
				title: 'Academic Year 2021-2022 | Semester I',
				status: 'COMPLETED',
				courses: [
					{ code: 'CS301', subjectDescription: 'Database Management Systems', grade: 'A+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 4.0, points: 16.0 },
					{ code: 'CS302', subjectDescription: 'Operating Systems & Architecture', grade: 'A', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'CS305', subjectDescription: 'Software Engineering Principles', grade: 'A-', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 11.1 },
					{ code: 'MAT204', subjectDescription: 'Discrete Mathematics II', grade: 'B+', gradeBadgeClass: 'text-secondary bg-secondary-container border-secondary', credit: 3.0, points: 9.9 },
					{ code: 'HUM101', subjectDescription: 'Professional Ethics in Computing', grade: 'A+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 2.0, points: 8.0 },
				],
				semesterTotals: { credit: 15.0, points: 57.0 },
				semesterGpa: 3.80,
				cumulativeGpa: 3.72
			},
			{
				id: 'sem-2021-2',
				title: 'Academic Year 2021-2022 | Semester II',
				status: 'COMPLETED',
				courses: [
					{ code: 'CS310', subjectDescription: 'Artificial Intelligence & Heuristics', grade: 'A', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 4.0, points: 16.0 },
					{ code: 'CS312', subjectDescription: 'Web Technologies & Cloud Architecture', grade: 'A+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
					{ code: 'CS315', subjectDescription: 'Cyber Security & Cryptography', grade: 'A-', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 11.1 },
					{ code: 'CS320', subjectDescription: 'Computer Networks & Protocols', grade: 'B+', gradeBadgeClass: 'text-secondary bg-secondary-container border-secondary', credit: 3.0, points: 9.9 },
					{ code: 'CS399', subjectDescription: 'Junior Capstone Project', grade: 'A+', gradeBadgeClass: 'text-primary bg-primary-fixed-dim border-primary', credit: 3.0, points: 12.0 },
				],
				semesterTotals: { credit: 16.0, points: 61.0 },
				semesterGpa: 3.81,
				cumulativeGpa: 3.75
			}
		]
	}
];
