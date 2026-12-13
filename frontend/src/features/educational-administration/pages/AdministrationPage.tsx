import { useState } from 'react'

import AdministrationNavigation from '../components/AdministrationNavigation'

import type {
    AdministrationSection
} from '../components/AdministrationNavigation'

import EducationalCenterPage from '../../educational-centers/pages/educational-center.page'
import AcademicYearPage from '../../academic-years/pages/academic-year.page'
import ProfessionalFamilyPage from '../../professional-families/pages/professional-family.page'
import TrainingProgramPage from '../../training-programs/pages/training-program.page'
import TutorAssignmentPage from '../../tutor-assignments/pages/tutor-assignment.page'
import StudentEnrollmentPage from '../../students-enrollments/pages/student-enrollment.page'

import PageHeader from '../../../components/layout/PageHeader'

// Main educational administration page.
export default function AdministrationPage() {

    const [activeSection, setActiveSection] =
        useState<AdministrationSection>('educational-centers')

    // Render the selected administration module.
    const renderSection = () => {
        switch (activeSection) {

            case 'educational-centers':
                return <EducationalCenterPage />

            case 'academic-years':
                return <AcademicYearPage />

            case 'professional-families':
                return <ProfessionalFamilyPage />

            case 'training-programs':
                return <TrainingProgramPage />

            case 'tutor-assignments':
                return <TutorAssignmentPage />

            case 'students-enrollments':
                return <StudentEnrollmentPage />
        }
    }

    return (
        <div className="flex flex-col gap-6">

            <PageHeader
                title="Administración educativa"
                description="Gestiona la estructura académica de PRISMA FP Canarias."
            />

            <AdministrationNavigation
                activeSection={activeSection}
                onNavigate={setActiveSection}
            />

            {renderSection()}

        </div>
    )
}