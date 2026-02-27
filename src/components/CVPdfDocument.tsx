'use client';

import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';
import { CVData, DesignTheme, defaultTheme } from './CVTemplates';

// Register standard fonts
Font.register({
    family: 'Helvetica-Bold',
    src: 'Helvetica-Bold'
});

// Styles
const styles = StyleSheet.create({
    page: {
        flexDirection: 'column',
        backgroundColor: '#FFFFFF',
        padding: 30,
        fontFamily: 'Helvetica',
    },
    // Modern Styles
    modernHeader: {
        borderBottomWidth: 2,
        borderBottomColor: '#3b82f6', // brand-blue
        paddingBottom: 20,
        marginBottom: 20,
    },
    modernName: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#0f172a', // slate-900
        marginBottom: 4,
    },
    modernJobTitle: {
        fontSize: 14,
        color: '#3b82f6',
        fontWeight: 'normal',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    modernContact: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 15,
        marginTop: 10,
        fontSize: 9,
        color: '#475569', // slate-600
    },
    sectionTitle: {
        fontSize: 11,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1,
        color: '#1e293b',
        borderBottomWidth: 1,
        borderBottomColor: '#f1f5f9',
        paddingBottom: 4,
        marginBottom: 12,
        marginTop: 18,
    },
    normalText: {
        fontSize: 10,
        color: '#475569',
        lineHeight: 1.6,
    },
    expItem: {
        marginBottom: 15,
    },
    expHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 2,
    },
    expTitle: {
        fontSize: 11,
        fontWeight: 'bold',
        color: '#0f172a',
    },
    expDate: {
        fontSize: 9,
        color: '#94a3b8',
    },
    expCompany: {
        fontSize: 10,
        color: '#3b82f6',
        marginBottom: 4,
        fontWeight: 'bold',
    },
    twoCol: {
        flexDirection: 'row',
        gap: 20,
    },
    col: {
        flex: 1,
    },

    // Classic Styles overrides
    classicPage: {
        fontFamily: 'Times-Roman',
    },
    classicHeader: {
        borderBottomWidth: 1,
        borderBottomColor: '#cbd5e1',
        paddingBottom: 20,
        marginBottom: 20,
        alignItems: 'center',
    },
    classicName: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    classicJobTitle: {
        fontSize: 14,
        fontStyle: 'italic',
        marginBottom: 5,
    },
    // Creative Styles
    creativePage: {
        flexDirection: 'row',
        padding: 0,
        fontFamily: 'Helvetica',
    },
    creativeSidebar: {
        width: '30%',
        backgroundColor: '#0f172a',
        color: '#FFFFFF',
        padding: 20,
        height: '100%',
    },
    creativeMain: {
        width: '70%',
        backgroundColor: '#FFFFFF',
        padding: 30,
        height: '100%',
    },
    creativeAvatar: {
        width: 60,
        height: 60,
        backgroundColor: '#1e293b',
        borderRadius: '50%',
        marginBottom: 10,
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        border: '2px solid #3b82f6',
    },
    creativeSideTitle: {
        fontSize: 8,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        color: '#64748b',
        borderBottomWidth: 0.5,
        borderBottomColor: '#334155',
        paddingBottom: 4,
        marginBottom: 10,
        marginTop: 20,
    },
    creativeSideText: {
        fontSize: 8,
        color: '#94a3b8',
        marginBottom: 4,
    },
    creativeBadge: {
        padding: '2 6',
        backgroundColor: '#1e293b',
        borderRadius: 4,
        fontSize: 7,
        color: '#cbd5e1',
        marginBottom: 5,
        marginRight: 5,
    },
    classicContact: {
        fontSize: 10,
        color: '#475569',
    },
});

interface CVPdfProps {
    data: CVData;
    template: string;
    theme?: DesignTheme;
}

export const CVPdfDocument: React.FC<CVPdfProps> = ({ data, template, theme = defaultTheme }) => {
    // Dynamic fonts for PDF
    const getPdfFont = (font?: string) => {
        switch (font) {
            case 'serif': return 'Times-Roman';
            case 'mono': return 'Courier';
            default: return 'Helvetica';
        }
    };

    const pdfFont = getPdfFont(theme.font);
    const primaryColor = theme.primaryColor;

    // Dynamic Styles
    const dynamicStyles = StyleSheet.create({
        page: {
            flexDirection: 'column',
            backgroundColor: '#FFFFFF',
            padding: 30,
            fontFamily: pdfFont,
        },
        modernHeader: {
            borderBottomWidth: 4,
            borderBottomColor: primaryColor,
            paddingBottom: 20,
            marginBottom: 20,
        },
        modernJobTitle: {
            fontSize: 14,
            color: primaryColor,
            fontWeight: 'normal',
            textTransform: 'uppercase',
            letterSpacing: 1,
        },
        expCompany: {
            fontSize: 10,
            color: primaryColor,
            marginBottom: 4,
            fontWeight: 'bold',
        },
        classicHeader: {
            borderBottomWidth: 1,
            borderBottomColor: primaryColor === '#2563eb' ? '#cbd5e1' : primaryColor,
            paddingBottom: 20,
            marginBottom: 20,
            alignItems: 'center',
        },
        classicSectionTitleColor: {
            borderBottomColor: primaryColor,
        },
        creativeSidebar: {
            width: '30%',
            backgroundColor: primaryColor,
            color: '#FFFFFF',
            padding: 20,
            height: '100%',
        },
        creativeAvatar: {
            width: 60,
            height: 60,
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: '50%',
            marginBottom: 10,
            alignSelf: 'center',
            justifyContent: 'center',
            alignItems: 'center',
            border: `2px solid ${theme.accentColor || 'rgba(255,255,255,0.3)'}`,
        },
        creativeJobTitle: {
            fontSize: 9,
            color: theme.accentColor || '#3b82f6',
            textAlign: 'center',
            fontWeight: 'bold',
            textTransform: 'uppercase',
        },
        creativeSideTitle: {
            fontSize: 8,
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: 1.5,
            color: 'white',
            opacity: 0.6,
            borderBottomWidth: 0.5,
            borderBottomColor: 'rgba(255,255,255,0.2)',
            paddingBottom: 4,
            marginBottom: 10,
            marginTop: 20,
        },
        creativeSideText: {
            fontSize: 8,
            color: 'white',
            opacity: 0.8,
            marginBottom: 4,
        },
        creativeBadge: {
            padding: '2 6',
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: 4,
            fontSize: 7,
            color: 'white',
            marginBottom: 5,
            marginRight: 5,
            border: '0.5px solid rgba(255,255,255,0.2)',
        }
    });

    if (template === 'creative') {
        return (
            <Document>
                <Page size="A4" style={[styles.creativePage, { fontFamily: pdfFont }]}>
                    {/* Sidebar */}
                    <View style={dynamicStyles.creativeSidebar}>
                        <View style={dynamicStyles.creativeAvatar}>
                            <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>
                                {data.personalInfo.fullName.charAt(0)}
                            </Text>
                        </View>
                        <Text style={{ fontSize: 16, fontWeight: 'bold', textAlign: 'center', marginBottom: 2 }}>{data.personalInfo.fullName}</Text>
                        <Text style={dynamicStyles.creativeJobTitle}>{data.personalInfo.jobTitle}</Text>

                        <Text style={dynamicStyles.creativeSideTitle}>Contact</Text>
                        <Text style={dynamicStyles.creativeSideText}>{data.personalInfo.email}</Text>
                        <Text style={dynamicStyles.creativeSideText}>{data.personalInfo.phone}</Text>
                        <Text style={dynamicStyles.creativeSideText}>{data.personalInfo.address}</Text>

                        <Text style={dynamicStyles.creativeSideTitle}>Skills</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                            {data.skills.map((skill, i) => (
                                <Text key={i} style={dynamicStyles.creativeBadge}>{skill}</Text>
                            ))}
                        </View>
                    </View>

                    {/* Main Content */}
                    <View style={styles.creativeMain}>
                        <View style={{ marginBottom: 20 }}>
                            <Text style={[styles.sectionTitle, { marginTop: 0 }]}>
                                <View style={{ width: 4, height: 4, backgroundColor: primaryColor, borderRadius: 2, marginRight: 5 }} />
                                Profile
                            </Text>
                            <Text style={styles.normalText}>{data.summary}</Text>
                        </View>

                        <View style={{ marginBottom: 20 }}>
                            <Text style={styles.sectionTitle}>
                                <View style={{ width: 4, height: 4, backgroundColor: primaryColor, borderRadius: 2, marginRight: 5 }} />
                                Experience
                            </Text>
                            {data.experience.map((exp, i) => (
                                <View key={i} style={styles.expItem}>
                                    <View style={styles.expHeader}>
                                        <Text style={styles.expTitle}>{exp.jobTitle}</Text>
                                        <Text style={styles.expDate}>{exp.startDate} - {exp.endDate}</Text>
                                    </View>
                                    <Text style={dynamicStyles.expCompany}>{exp.company}</Text>
                                    <Text style={styles.normalText}>{exp.description}</Text>
                                </View>
                            ))}
                        </View>

                        <View>
                            <Text style={styles.sectionTitle}>
                                <View style={{ width: 4, height: 4, backgroundColor: primaryColor, borderRadius: 2, marginRight: 5 }} />
                                Education
                            </Text>
                            {data.education.map((edu, i) => (
                                <View key={i} style={{ marginBottom: 10 }}>
                                    <Text style={styles.expTitle}>{edu.degree}</Text>
                                    <Text style={styles.normalText}>{edu.school}, {edu.graduationDate}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                </Page>
            </Document>
        );
    }

    return (
        <Document>
            <Page size="A4" style={dynamicStyles.page}>
                {/* Header */}
                <View style={template === 'modern' ? dynamicStyles.modernHeader : dynamicStyles.classicHeader}>
                    <Text style={template === 'modern' ? styles.modernName : [styles.classicName, { color: primaryColor === '#2563eb' ? '#111827' : primaryColor }]}>
                        {data.personalInfo.fullName}
                    </Text>
                    <Text style={template === 'modern' ? dynamicStyles.modernJobTitle : styles.classicJobTitle}>
                        {data.personalInfo.jobTitle}
                    </Text>
                    <View style={template === 'modern' ? styles.modernContact : styles.classicContact}>
                        <Text>{data.personalInfo.email} | {data.personalInfo.phone} | {data.personalInfo.address}</Text>
                    </View>
                </View>

                {/* Summary */}
                <View style={{ marginBottom: 15 }}>
                    <Text style={[styles.sectionTitle, dynamicStyles.classicSectionTitleColor]}>Professional Summary</Text>
                    <Text style={styles.normalText}>{data.summary}</Text>
                </View>

                {/* Experience */}
                <View style={{ marginBottom: 15 }}>
                    <Text style={[styles.sectionTitle, dynamicStyles.classicSectionTitleColor]}>Experience</Text>
                    {data.experience.map((exp, i) => (
                        <View key={i} style={styles.expItem}>
                            <View style={styles.expHeader}>
                                <Text style={styles.expTitle}>{exp.jobTitle}</Text>
                                <Text style={styles.expDate}>{exp.startDate} - {exp.endDate}</Text>
                            </View>
                            <Text style={dynamicStyles.expCompany}>{exp.company}</Text>
                            <Text style={styles.normalText}>{exp.description}</Text>
                        </View>
                    ))}
                </View>

                {/* Education & Skills */}
                <View style={styles.twoCol}>
                    <View style={styles.col}>
                        <Text style={[styles.sectionTitle, dynamicStyles.classicSectionTitleColor]}>Education</Text>
                        {data.education.map((edu, i) => (
                            <View key={i} style={styles.expItem}>
                                <Text style={styles.expTitle}>{edu.degree}</Text>
                                <Text style={styles.normalText}>{edu.school}, {edu.graduationDate}</Text>
                            </View>
                        ))}
                    </View>
                    <View style={styles.col}>
                        <Text style={[styles.sectionTitle, dynamicStyles.classicSectionTitleColor]}>Skills</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                            {data.skills.map((skill, i) => (
                                <Text key={i} style={[styles.normalText, { marginRight: 10 }]}>• {skill}</Text>
                            ))}
                        </View>
                    </View>
                </View>

            </Page>
        </Document>
    );
};
