'use client';

import { useEffect, useState } from 'react';
import { SheetLink } from '@/components/SheetLink';
import {
    LEVEL_LABEL,
    ROLES_BY_TIME,
    SKILL_GROUPS,
    roleMonths,
    roleYears,
    skillSpan,
    type RoleId,
    type Skill,
} from '@/content/profile';

const COLUMNS = ROLES_BY_TIME.map((role) => `minmax(0.75rem, ${roleMonths(role)}fr)`).join(' ');
const ALL_SKILLS = SKILL_GROUPS.flatMap((group) => group.skills);

function isRoleId(value: string): value is RoleId {
    return ROLES_BY_TIME.some((role) => role.id === value);
}

/**
 * The skills against the roles. The scale at the top has one segment for
 * each role. Each skill has a strip on the same scale that shows the roles
 * where I used it.
 *
 * A reader can go both ways: choose a role to see its skills, or point at a
 * skill to see its roles on the scale.
 */
export function SkillsBoard() {
    const [role, setRole] = useState<RoleId | null>(null);
    const [skill, setSkill] = useState<Skill | null>(null);

    // A link from the Experience sheet names a role in the address, as `#role-senior`.
    useEffect(() => {
        const read = () => {
            const id = window.location.hash.replace('#role-', '');
            if (isRoleId(id)) {
                setRole(id);
            }
        };
        read();
        window.addEventListener('hashchange', read);
        return () => window.removeEventListener('hashchange', read);
    }, []);

    const activeRole = role ? ROLES_BY_TIME.find((item) => item.id === role) : null;
    const count = role ? ALL_SKILLS.filter((item) => item.roles.includes(role)).length : ALL_SKILLS.length;

    return (
        <div className="board" data-filtered={role ? '' : undefined}>
            <div className="board__top">
                <div className="board__scale" style={{ gridTemplateColumns: COLUMNS }} role="group" aria-label="Show the skills of one role">
                    {ROLES_BY_TIME.map((item) => {
                        const lit = skill ? skill.roles.includes(item.id) : role === item.id;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                className="board__role"
                                aria-pressed={role === item.id}
                                data-lit={lit ? '' : undefined}
                                data-short={roleMonths(item) < 18 ? '' : undefined}
                                title={`${item.title}, ${roleYears(item)}`}
                                onClick={() => setRole(role === item.id ? null : item.id)}
                            >
                                <span className="board__role-year">{item.from.slice(0, 4)}</span>
                                <span className="visually-hidden">
                                    {item.title}, {item.org}, {roleYears(item)}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <p className="board__caption" aria-live="polite">
                    {skill ? (
                        <>
                            <b>{skill.name}.</b> {LEVEL_LABEL[skill.level]}. {skillSpan(skill)}, in{' '}
                            {skill.roles.length === 1 ? 'one role' : `${skill.roles.length} roles`}.
                        </>
                    ) : activeRole ? (
                        <>
                            <b>{activeRole.title}.</b> {activeRole.org}, {roleYears(activeRole)}. {count} skills.{' '}
                            <SheetLink href={`/experience/#${activeRole.id}`}>Open this role</SheetLink>{' '}
                            <button type="button" className="board__reset" onClick={() => setRole(null)}>
                                Show all roles
                            </button>
                        </>
                    ) : (
                        <>
                            <b>All seven roles, 2014 to now.</b> Choose a segment of the scale to see the skills of one
                            role. Point at a skill to see where I used it.
                        </>
                    )}
                </p>
            </div>

            {SKILL_GROUPS.map((group) => (
                <section key={group.id} className="board__group" aria-labelledby={`skills-${group.id}`}>
                    <h2 id={`skills-${group.id}`}>{group.title}</h2>
                    <ul className="board__list">
                        {group.skills.map((item) => {
                            const used = !role || item.roles.includes(role);
                            return (
                                <li
                                    key={item.name}
                                    className="skill"
                                    data-off={used ? undefined : ''}
                                    data-active={skill === item ? '' : undefined}
                                    tabIndex={0}
                                    onMouseEnter={() => setSkill(item)}
                                    onMouseLeave={() => setSkill(null)}
                                    onFocus={() => setSkill(item)}
                                    onBlur={() => setSkill(null)}
                                >
                                    <div className="skill__text">
                                        <p className="skill__name">{item.name}</p>
                                        {item.note ? <p className="skill__note">{item.note}</p> : null}
                                    </div>
                                    <p className={`skill__level skill__level--${item.level}`}>{LEVEL_LABEL[item.level]}</p>
                                    <div className="skill__strip" style={{ gridTemplateColumns: COLUMNS }} aria-hidden="true">
                                        {ROLES_BY_TIME.map((roleItem) => (
                                            <span
                                                key={roleItem.id}
                                                data-on={item.roles.includes(roleItem.id) ? '' : undefined}
                                                data-current={role === roleItem.id ? '' : undefined}
                                            />
                                        ))}
                                    </div>
                                    <p className="skill__span">
                                        <span className="visually-hidden">Used </span>
                                        {skillSpan(item)}
                                    </p>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            ))}
        </div>
    );
}
