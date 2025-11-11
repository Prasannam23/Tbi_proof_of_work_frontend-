import { Button } from '@/components/ui/button';
import {
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

export default function EditProfile({
    profileDetails,
    handleInputChange,
    handleProfileSave,
    countryCodes,
    setProfileDetails,
    isProfileModified
}) {
    return (
        <div>
            <CardHeader>
                <CardTitle className="text-2xl md:text-3xl text-center lg:text-left text-[#1E3A8A]">
                    {profileDetails.firstName} {profileDetails.lastName}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form>
                    <div className="flex flex-col md:flex-row gap-8 border-t pt-6">
                        <div className="grid w-full md:w-1/2 gap-4">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="flex flex-col space-y-1.5 w-full sm:w-1/2">
                                    <Label htmlFor="firstName">First Name</Label>
                                    <Input
                                        id="firstName"
                                        name="firstName"
                                        value={profileDetails.firstName}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="flex flex-col space-y-1.5 w-full sm:w-1/2">
                                    <Label htmlFor="lastName">Last Name</Label>
                                    <Input
                                        id="lastName"
                                        name="lastName"
                                        value={profileDetails.lastName}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="nationalCode">National Code</Label>
                                <Input
                                    id="nationalCode"
                                    name="nationalCode"
                                    value={profileDetails.nationalCode}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="dob">Date Of Birth</Label>
                                <Input
                                    id="DOB"
                                    name="DOB"
                                    type="date"
                                    value={profileDetails.DOB}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="educationLevel">Education Level</Label>
                                <Input
                                    id="educationLevel"
                                    name="educationLevel"
                                    value={profileDetails.educationLevel}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>
                        <div className="grid w-full md:w-1/2 gap-4">
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    value={profileDetails.email}
                                    onChange={handleInputChange}
                                />
                            </div>
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="phone">Phone Number</Label>
                                <div className="flex">
                                    <Select
                                        onValueChange={(value) =>
                                            setProfileDetails({
                                                ...profileDetails,
                                                nationalCode: value,
                                            })
                                        }
                                        defaultValue={profileDetails.nationalCode}
                                    >
                                        <SelectTrigger className="w-[100px]">
                                            <SelectValue placeholder="+91" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {countryCodes.map((c) => (
                                                <SelectItem key={c.code} value={c.code}>
                                                    {c.code}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <Input
                                        id="phone"
                                        name="phone"
                                        className="rounded-l-none"
                                        value={profileDetails.phone}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="country">Country</Label>
                                <Input
                                    id="Country"
                                    name="Country"
                                    value={profileDetails.Country}
                                    onChange={handleInputChange}
                                />
                            </div>
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="city">City</Label>
                                <Input
                                    id="City"
                                    name="City"
                                    value={profileDetails.City}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>
                    </div>
                </form>
            </CardContent>
            <CardFooter className="border-t pt-6 mt-6">
                <Button onClick={handleProfileSave} disabled={!isProfileModified}>
                    Save Changes
                </Button>
            </CardFooter>
        </div>
    );
}
