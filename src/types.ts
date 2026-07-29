export interface CourseRecord {
	code: string;
	subjectDescription: string;
	grade: string;
	gradeBadgeClass?: string;
	credit: number;
	points: number;
}

export interface SemesterData {
	id: string;
	title: string;
	status: string;
	courses: CourseRecord[];
	semesterTotals: {
		credit: number;
		points: number;
	};
	semesterGpa: number;
	cumulativeGpa: number;
}

export interface AcademicYearData {
	id: string;
	yearName: string;
	label: string;
	iconName: string;
	semesters: SemesterData[];
}

export interface StudentInfo {
	name: string;
	studentId: string;
	dateOfAdmission: string;
	documentNo: string;
	dateIssued: string;
	program: string;
	avatarUrl: string;
}
