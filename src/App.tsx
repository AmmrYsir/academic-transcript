import { Component, createSignal, createMemo } from 'solid-js';
import { STUDENT_INFO, ACADEMIC_YEARS } from './data/transcriptData';
import { TopAppBar } from './components/TopAppBar';
import { SideNavBar } from './components/SideNavBar';
import { DocumentCanvas } from './components/DocumentCanvas';
import { Footer } from './components/Footer';

const App: Component = () => {
	const [selectedYearId, setSelectedYearId] = createSignal<string>('year-2023');

	const handlePrint = () => {
		window.print();
	};

	const displayedSemesters = createMemo(() => {
		const selectedYear = ACADEMIC_YEARS.find((y) => y.id === selectedYearId());
		return selectedYear ? selectedYear.semesters : ACADEMIC_YEARS[0].semesters;
	});

	return (
		<div class="min-h-screen bg-background text-on-surface">
			{/* Top Header Bar */}
			<TopAppBar student={STUDENT_INFO} onPrint={handlePrint} />

			{/* Main Grid Container */}
			<div class="max-w-[1200px] mx-auto flex min-h-screen relative">
				{/* Sidebar Nav */}
				<SideNavBar
					years={ACADEMIC_YEARS}
					selectedYearId={selectedYearId()}
					onSelectYear={(id) => setSelectedYearId(id)}
					program={STUDENT_INFO.program}
				/>

				{/* Main Document Content */}
				<main class="flex-1 p-gutter md:ml-4">
					<DocumentCanvas student={STUDENT_INFO} semesters={displayedSemesters()} />
					<Footer />
				</main>
			</div>
		</div>
	);
};

export default App;
