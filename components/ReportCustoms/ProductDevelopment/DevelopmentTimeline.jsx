import * as React from 'react';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
import TimelineDot from '@mui/lab/TimelineDot';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';

export default function DevelopmentTimeline({ data }) {
    const theme = useTheme();

    return (
        <>
            <h3 className={`text-lg md:text-xl text-center font-semibold mb-4 ${theme.palette.mode === "light" ? "text-gray-500" : "text-white"}`}>
                Development Timeline
            </h3>
            <div className=''>
                <Timeline position="alternate">
                    {data.map((item, index) => (
                        <TimelineItem key={index}>
                            <TimelineOppositeContent
                                sx={{
                                    m: 'auto 0',
                                    color: theme.palette.mode === 'dark' ? '#bbb' : 'text.secondary',
                                }}
                                align={index % 2 === 0 ? 'right' : 'left'}
                                variant="body2"
                            >
                                <span className='text-gray-400'>{item.label}</span>
                            </TimelineOppositeContent>

                            <TimelineSeparator>
                                {index !== 0 && <TimelineConnector />}
                                <TimelineDot>
                                    <span role="img" aria-label="icon">
                                        {item.emoji}
                                    </span>
                                </TimelineDot>
                                {index !== data.length - 1 && <TimelineConnector />}
                            </TimelineSeparator>

                            <TimelineContent sx={{ py: '12px', px: 2 }}>
                                <Typography variant="h6" component="span">
                                    <span className=''>{item.phase}</span>
                                </Typography>
                                <Typography><span className='text-gray-500 text-sm md:text-base'>{item.description}</span></Typography>
                            </TimelineContent>
                        </TimelineItem>
                    ))}
                </Timeline >
            </div>
        </>
    );
}
